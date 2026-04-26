import { Ionicons } from '@expo/vector-icons';
import { Href, router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SafeBlurView } from '@/components/p3/SafeBlurView';
import { TopBar } from '@/components/p3/TopBar';
import { Card } from '@/components/p3/ScreenScroll';
import { Brand } from '@/constants/theme';
import { useOrder } from '@/contexts/OrderContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { getProductById } from '@/data/catalog';
import { F } from '@/hooks/useAppFonts';
import { STICKY_DETAIL_FOOTER } from '@/lib/layoutConstants';
import { isOnLineSheet } from '@/lib/orderSheet';
import { asSingleParam } from '@/lib/routeParams';

export default function ProductDetailScreen() {
  const params = useLocalSearchParams();
  const id = asSingleParam((params as { id?: string | string[] }).id);
  const insets = useSafeAreaInsets();
  const { addLine, lines } = useOrder();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const item = id ? getProductById(id) : undefined;

  if (!item) {
    return (
      <View style={[styles.root, { backgroundColor: isDark ? Brand.dark.bg : Brand.light.bg }]}>
        <TopBar title="Not found" back />
        <Text style={{ color: m, fontFamily: F.body, paddingHorizontal: 20 }}>This product is not available.</Text>
      </View>
    );
  }

  const add = () => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addLine({ kind: 'product', name: item.name, quantity: '1', unit: 'ea', detail: item.id });
  };

  const inSheet = isOnLineSheet(lines, 'product', item.id);

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? Brand.dark.bg : Brand.light.bg }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + STICKY_DETAIL_FOOTER }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Image source={item.image} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={[`${item.accent}99`, isDark ? '#070A0D' : '#F6F0E8', isDark ? Brand.dark.bg : Brand.light.bg]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
          <View style={styles.topBar}>
            <TopBar title="Product" back />
          </View>
          <View style={[styles.heroText, { marginTop: Math.min(insets.top + 72, 120) }]}>
            {item.badge ? (
              <View style={[styles.badge, { backgroundColor: item.accent }]}>
                <Text style={{ color: '#fff', fontFamily: F.body600, fontSize: 11, letterSpacing: 0.6 }}>{item.badge}</Text>
              </View>
            ) : null}
            <Text style={{ color: fg, fontFamily: F.display, fontSize: 30, lineHeight: 34, marginTop: 8 }}>{item.name}</Text>
            <Text style={{ color: m, fontFamily: F.body, fontSize: 16, lineHeight: 24, marginTop: 10 }}>{item.description}</Text>
          </View>
        </View>

        <View style={styles.body}>
          {item.specs.length ? (
            <View style={styles.chips}>
              {item.specs.map((s) => (
                <View
                  key={s}
                  style={[styles.chip, { borderColor: item.accent + '55', backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : item.accent + '14' }]}>
                  <Ionicons name="checkmark-circle" size={16} color={item.accent} />
                  <Text style={{ color: fg, fontFamily: F.body500, fontSize: 13, marginLeft: 6 }}>{s}</Text>
                </View>
              ))}
            </View>
          ) : null}

          <Text style={{ color: m, fontFamily: F.body600, fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
            Trade brief
          </Text>
          <Card>
            <Text style={{ color: fg, fontFamily: F.body, fontSize: 16, lineHeight: 26 }}>{item.longBody}</Text>
          </Card>
        </View>
      </ScrollView>

      <View
        style={[
          styles.sticky,
          {
            paddingBottom: Math.max(insets.bottom, 12),
            backgroundColor: isDark ? 'rgba(7,10,13,0.96)' : 'rgba(246,240,232,0.96)',
          },
        ]}>
        <SafeBlurView
          isDark={isDark}
          intensity={isDark ? 24 : 40}
          tint={isDark ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.stickyIn}>
          {inSheet ? (
            <View style={[styles.addBtn, styles.addBtnInCart]}>
              <Ionicons name="checkmark-circle" size={22} color="#fff" />
              <Text style={{ color: '#fff', fontFamily: F.body700, fontSize: 16, marginLeft: 8 }}>In cart</Text>
            </View>
          ) : (
            <Pressable
              onPress={add}
              style={({ pressed }) => [styles.addBtn, { opacity: pressed ? 0.9 : 1, backgroundColor: item.accent }]}>
              <Ionicons name="add-circle" size={22} color="#fff" />
              <Text style={{ color: '#fff', fontFamily: F.body700, fontSize: 16, marginLeft: 8 }}>Add to line sheet</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => router.push('/(main)/(tabs)/order' as Href)}
            style={({ pressed }) => [styles.sec, pressed && { opacity: 0.8 }]}>
            <Text style={{ color: item.accent, fontFamily: F.body600, fontSize: 15 }}>Open order tab →</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { minHeight: 360 },
  topBar: { position: 'absolute', left: 0, right: 0, zIndex: 2, paddingHorizontal: 12 },
  heroText: { padding: 20, zIndex: 1 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  body: { paddingHorizontal: 20, marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  chip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1 },
  sticky: { position: 'absolute', left: 0, right: 0, bottom: 0, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(0,0,0,0.08)' },
  stickyIn: { paddingHorizontal: 20, paddingTop: 12, position: 'relative' },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, borderRadius: 16 },
  addBtnInCart: { backgroundColor: Brand.mint },
  sec: { paddingVertical: 10, alignItems: 'center' },
});
