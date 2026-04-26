import { Ionicons } from '@expo/vector-icons';
import { Href, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';

import { TopBar } from '@/components/p3/TopBar';
import { Card } from '@/components/p3/ScreenScroll';
import { Brand } from '@/constants/theme';
import { useOrder } from '@/contexts/OrderContext';
import { useProfile } from '@/contexts/ProfileContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';
import { useOptionalTabBarHeight } from '@/hooks/useOptionalTabBarHeight';
import { STICKY_ORDER_FOOTER } from '@/lib/layoutConstants';
import { parseLineQuantity } from '@/lib/orderSheet';
import { shareOrderPdf } from '@/lib/pdf';

const UNITS = ['ea', 'ctn', 'plt', 'pallet', 'kg', 'mth'] as const;

function setNum(q: string, n: number) {
  const v = Math.max(1, Math.min(99999, n));
  const rest = q.replace(/^\d+\s*/, '');
  return rest ? `${v} ${rest}`.trim() : String(v);
}

export default function OrderScreen() {
  const insets = useSafeAreaInsets();
  const tabBarH = useOptionalTabBarHeight();
  const { lines, orderNotes, setOrderNotes, updateLine, removeLine, clearOrder } = useOrder();
  const { profile, hasCompleteProfile } = useProfile();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const [busy, setBusy] = useState(false);
  const [phase, setPhase] = useState<'build' | 'review'>('build');

  useEffect(() => {
    if (lines.length === 0 && phase === 'review') {
      setPhase('build');
    }
  }, [lines.length, phase]);

  const goReview = () => {
    if (lines.length === 0) {
      Alert.alert('Add lines', 'Add at least one product or service from the catalogue or detail pages.');
      return;
    }
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setPhase('review');
  };

  const confirm = async () => {
    if (!hasCompleteProfile || !profile) {
      Alert.alert(
        'Create a profile first',
        'To generate your order PDF with your contact details, please add a profile. Open Profile from the menu.',
        [
          { text: 'Not now', style: 'cancel' },
          { text: 'Open profile', onPress: () => router.push('/(main)/profile' as Href) },
        ]
      );
      return;
    }
    if (lines.length === 0) {
      Alert.alert('Add lines', 'Your request sheet is empty.');
      return;
    }
    setBusy(true);
    try {
      await shareOrderPdf({ profile, lines, orderNotes });
      clearOrder();
      setPhase('build');
      router.replace('/(main)/contact' as Href);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Please try again.';
      Alert.alert('Could not create PDF', msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? Brand.dark.bg : Brand.light.bg }}>
      <LinearGradient
        colors={isDark ? [Brand.dark.bg, Brand.dark.bgAlt, Brand.dark.bg] : [Brand.light.bg, Brand.light.bgAlt, Brand.light.bg]}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView
        contentContainerStyle={{
          paddingBottom: tabBarH + STICKY_ORDER_FOOTER + 16,
          paddingHorizontal: 20,
          paddingTop: 8,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}>
        <TopBar
          title="Order"
          subtitle={phase === 'build' ? 'Build request · 01' : 'Review · 02'}
        />
        <View style={styles.steps}>
          <View style={styles.stepBlock}>
            <View style={[styles.bubble, phase === 'build' && styles.bubbleOn]}>
              <Text style={[styles.bubbleN, phase !== 'build' && { color: Brand.copper }]}>1</Text>
            </View>
            <Text style={{ color: m, fontFamily: F.body500, fontSize: 12, marginTop: 4 }}>Build</Text>
          </View>
          <View style={styles.stepLine} />
          <View style={styles.stepBlock}>
            <View style={[styles.bubble, phase === 'review' && styles.bubbleOn]}>
              <Text style={[styles.bubbleN, phase !== 'review' && { color: Brand.copper }]}>2</Text>
            </View>
            <Text style={{ color: m, fontFamily: F.body500, fontSize: 12, marginTop: 4 }}>Review</Text>
          </View>
        </View>

        {phase === 'build' ? (
          <>
            <Text style={{ color: m, fontFamily: F.body, fontSize: 14, lineHeight: 20, marginBottom: 12 }}>
              Refine each line: quantity, unit, and detail. Commercial terms are agreed outside the app.
            </Text>
            {lines.length === 0 ? (
              <Card>
                <Text style={{ color: m, fontFamily: F.body500, textAlign: 'center', padding: 8 }}>
                  Your sheet is empty. Add from Products, Services, or item detail pages.
                </Text>
              </Card>
            ) : (
              lines.map((line, i) => (
                <Animated.View key={line.id} entering={FadeInUp.delay(45 * i)}>
                  <Card style={styles.line}>
                    <View style={styles.lineTop}>
                      <View style={[styles.kindPill, { backgroundColor: line.kind === 'product' ? Brand.primary : Brand.copper }]}>
                        <Text style={{ color: '#fff', fontSize: 10, fontFamily: F.body700, letterSpacing: 0.5 }}>
                          {line.kind === 'product' ? 'PRODUCT' : 'SERVICE'}
                        </Text>
                      </View>
                      <Pressable
                        onPress={() => {
                          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                          removeLine(line.id);
                        }}
                        hitSlop={8}>
                        <Ionicons name="trash-outline" size={22} color="#c62828" />
                      </Pressable>
                    </View>
                    <Text style={{ color: fg, fontFamily: F.body700, fontSize: 17, marginTop: 10 }}>{line.name}</Text>
                    <Text style={[styles.label, { color: m }]}>Quantity</Text>
                    <View style={styles.rowQty}>
                      <Pressable
                        style={styles.stepBtn}
                        onPress={() => {
                          void Haptics.selectionAsync();
                          updateLine(line.id, { quantity: setNum(line.quantity, parseLineQuantity(line.quantity) - 1) });
                        }}>
                        <Ionicons name="remove" size={20} color={fg} />
                      </Pressable>
                      <TextInput
                        value={line.quantity}
                        onChangeText={(t) => updateLine(line.id, { quantity: t })}
                        keyboardType="default"
                        style={[styles.qtyInp, { color: fg, borderColor: isDark ? Brand.dark.border : Brand.light.border }]}
                      />
                      <Pressable
                        style={styles.stepBtn}
                        onPress={() => {
                          void Haptics.selectionAsync();
                          updateLine(line.id, { quantity: setNum(line.quantity, parseLineQuantity(line.quantity) + 1) });
                        }}>
                        <Ionicons name="add" size={20} color={fg} />
                      </Pressable>
                    </View>
                    <Text style={[styles.label, { color: m }]}>Unit</Text>
                    <View style={styles.unitRow}>
                      {UNITS.map((u) => {
                        const on = (line.unit || 'ea') === u;
                        return (
                          <Pressable
                            key={u}
                            onPress={() => {
                              void Haptics.selectionAsync();
                              updateLine(line.id, { unit: u });
                            }}
                            style={[
                              styles.unitChip,
                              on && { backgroundColor: Brand.copper, borderColor: Brand.copper },
                              !on && { borderColor: isDark ? Brand.dark.border : Brand.light.border },
                            ]}>
                            <Text
                              style={{
                                color: on ? '#fff' : fg,
                                fontFamily: F.body600,
                                fontSize: 12,
                              }}>
                              {u}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                    <Text style={[styles.label, { color: m }]}>Line detail / ref</Text>
                    <TextInput
                      value={line.detail ?? ''}
                      onChangeText={(t) => updateLine(line.id, { detail: t })}
                      placeholder="Optional"
                      placeholderTextColor={m}
                      style={[styles.inp, { color: fg, borderColor: isDark ? Brand.dark.border : Brand.light.border }]}
                    />
                  </Card>
                </Animated.View>
              ))
            )}
            <Text style={[styles.label, { color: m }]}>Order notes (all lines)</Text>
            <TextInput
              value={orderNotes}
              onChangeText={setOrderNotes}
              multiline
              placeholder="Despatch window, account references, channel…"
              placeholderTextColor={m}
              style={[
                styles.notes,
                { color: fg, borderColor: isDark ? Brand.dark.border : Brand.light.border, backgroundColor: isDark ? Brand.dark.card : Brand.light.card },
              ]}
            />
          </>
        ) : (
          <>
            <Text style={{ color: m, fontFamily: F.body, fontSize: 14, marginBottom: 10 }}>
              Confirm the snapshot below, then generate your PDF. You can still go back to edit line items.
            </Text>
            {lines.map((line, i) => (
              <Animated.View key={line.id} entering={FadeIn.delay(30 * i)}>
                <Card style={styles.reviewLine}>
                  <Text style={{ color: m, fontFamily: F.body600, fontSize: 11, textTransform: 'uppercase' }}>{line.kind}</Text>
                  <Text style={{ color: fg, fontFamily: F.body700, fontSize: 16, marginTop: 4 }}>{line.name}</Text>
                  <Text style={{ color: m, fontFamily: F.body, fontSize: 14, marginTop: 6 }}>
                    {line.quantity} {line.unit || 'ea'}
                    {line.detail ? ` · ${line.detail}` : ''}
                  </Text>
                </Card>
              </Animated.View>
            ))}
            <Text style={[styles.label, { color: m }]}>Order notes</Text>
            <Text style={{ color: fg, fontFamily: F.body, fontSize: 15, lineHeight: 22 }}>{orderNotes || '—'}</Text>
          </>
        )}
      </ScrollView>

      <View
        style={[
          styles.sticky,
          {
            paddingBottom: Math.max(insets.bottom, 10),
            backgroundColor: isDark ? 'rgba(7,10,13,0.96)' : 'rgba(246,240,232,0.98)',
          },
        ]}>
        {phase === 'build' ? (
          <Pressable
            style={({ pressed }) => [styles.primary, { opacity: pressed ? 0.9 : 1, backgroundColor: Brand.copper }]}
            onPress={goReview}>
            <Text style={styles.primaryT}>Continue to review</Text>
            <Ionicons name="arrow-forward" size={22} color="#fff" />
          </Pressable>
        ) : (
          <View style={styles.dual}>
            <Pressable
              style={({ pressed }) => [styles.ghost, pressed && { opacity: 0.85, borderColor: Brand.copper }]}
              onPress={() => {
                void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setPhase('build');
              }}>
              <Ionicons name="chevron-back" size={20} color={Brand.copper} />
              <Text style={{ color: Brand.copper, fontFamily: F.body700, fontSize: 16 }}>Lines</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.primary, { flex: 1, opacity: pressed || busy ? 0.88 : 1, backgroundColor: Brand.gold }]}
              disabled={busy}
              onPress={confirm}>
              {busy ? (
                <ActivityIndicator color="#0A0E12" />
              ) : (
                <>
                  <Ionicons name="document-text" size={22} color="#0A0E12" />
                  <Text style={[styles.primaryT, { color: '#0A0E12' }]}>Generate PDF</Text>
                </>
              )}
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  steps: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16, marginTop: 4 },
  stepBlock: { alignItems: 'center' },
  bubble: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(184,87,58,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubbleOn: { backgroundColor: Brand.copper, borderColor: Brand.copper },
  bubbleN: { fontFamily: F.body700, fontSize: 16, color: '#fff' },
  stepLine: { flex: 1, height: 2, backgroundColor: 'rgba(184,87,58,0.25)', marginHorizontal: 8, borderRadius: 2, marginTop: 16 },
  line: { marginBottom: 12 },
  lineTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kindPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  label: { fontFamily: F.body600, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6, marginTop: 10, marginBottom: 6 },
  rowQty: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn: { width: 44, height: 44, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(10,61,74,0.2)', alignItems: 'center', justifyContent: 'center' },
  qtyInp: { flex: 1, borderWidth: 1, borderRadius: 12, padding: 12, fontFamily: F.body, fontSize: 16 },
  unitRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  unitChip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1, backgroundColor: 'transparent' },
  inp: { borderWidth: 1, borderRadius: 12, padding: 12, marginTop: 0, fontFamily: F.body, fontSize: 15 },
  notes: { minHeight: 88, borderWidth: 1, borderRadius: 14, padding: 12, textAlignVertical: 'top', fontSize: 15, marginTop: 0, fontFamily: F.body, marginBottom: 8 },
  reviewLine: { marginBottom: 10 },
  sticky: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 20, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(0,0,0,0.08)' },
  primary: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 16, borderRadius: 16 },
  primaryT: { color: '#fff', fontFamily: F.body700, fontSize: 17 },
  dual: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  ghost: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1.5, borderColor: 'rgba(184,87,58,0.4)', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16 },
});
