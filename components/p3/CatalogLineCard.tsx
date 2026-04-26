import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { Brand, Elevation } from '@/constants/theme';
import { useOrder } from '@/contexts/OrderContext';
import type { CatalogItem } from '@/data/catalog';
import { F } from '@/hooks/useAppFonts';
import { isOnLineSheet } from '@/lib/orderSheet';

type Props = {
  item: CatalogItem;
  index: number;
  kind: 'product' | 'service';
  isDark: boolean;
  onOpen: () => void;
  onQuickAdd: () => void;
  /** Primary action color for CTA (copper for products, gold for services) */
  cta: string;
  delay: number;
};

const kindLabel = { product: 'Wholesale line', service: 'Service offering' } as const;

export function CatalogLineCard({ item, index, kind, isDark, onOpen, onQuickAdd, cta, delay }: Props) {
  const { lines } = useOrder();
  const inSheet = isOnLineSheet(lines, kind, item.id);
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const lineNo = String(index + 1).padStart(2, '0');
  const borderC = isDark ? Brand.dark.border : Brand.light.border;
  const cardBg = isDark ? Brand.dark.card : Brand.light.card;
  const specs = item.specs.slice(0, 3);

  return (
    <Animated.View entering={FadeInUp.delay(delay).duration(400)}>
      <View
        style={[
          styles.wrap,
          {
            backgroundColor: cardBg,
            borderColor: borderC,
            ...Elevation.soft,
          },
        ]}>
        <View style={[styles.accentTop, { backgroundColor: item.accent }]} />

        <Pressable
          onPress={onOpen}
          style={({ pressed }) => [styles.tap, pressed && { opacity: 0.97 }]}
          android_ripple={{ color: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(10,61,74,0.08)' }}>
          <View style={styles.body}>
            <View style={styles.imgCol}>
              <Image source={item.image} style={styles.thumb} contentFit="cover" />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.45)']}
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
              />
              <View style={styles.indexBadge}>
                <Text style={styles.indexNo}>{lineNo}</Text>
              </View>
            </View>

            <View style={styles.content}>
              <Text style={[styles.kicker, { color: item.accent }]}>{kindLabel[kind]}</Text>
              {item.badge ? (
                <View style={[styles.badge, { backgroundColor: item.accent + '18' }]}>
                  <Text style={[styles.badgeT, { color: item.accent }]}>{item.badge}</Text>
                </View>
              ) : null}
              <Text style={[styles.title, { color: fg }]} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={[styles.desc, { color: m }]} numberOfLines={2}>
                {item.description}
              </Text>
              {specs.length > 0 ? (
                <View style={styles.specs}>
                  {specs.map((s) => (
                    <View
                      key={s}
                      style={[styles.specChip, { borderColor: item.accent + '35', backgroundColor: item.accent + (isDark ? '14' : '10') }]}>
                      <Text style={[styles.specText, { color: m }]} numberOfLines={1}>
                        {s}
                      </Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          </View>
        </Pressable>

        <View style={[styles.divider, { backgroundColor: borderC }]} />

        <View style={styles.footer}>
          {inSheet ? (
            <View style={[styles.addBtn, styles.addBtnInCart]}>
              <Ionicons name="checkmark-circle" size={18} color="#fff" />
              <Text style={[styles.addBtnT, { color: '#fff' }]}>In cart</Text>
            </View>
          ) : (
            <Pressable
              onPress={() => {
                void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                onQuickAdd();
              }}
              style={({ pressed }) => [styles.addBtn, { borderColor: cta + '55', opacity: pressed ? 0.88 : 1 }]}>
              <Ionicons name="add" size={18} color={cta} />
              <Text style={[styles.addBtnT, { color: cta }]}>Add to line sheet</Text>
            </Pressable>
          )}
          <Pressable
            onPress={onOpen}
            style={({ pressed }) => [styles.brief, pressed && { opacity: 0.8 }]}>
            <Text style={[styles.briefT, { color: Brand.primary }]}>View brief</Text>
            <Ionicons name="chevron-forward" size={18} color={Brand.primary} />
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
  },
  accentTop: { height: 3, width: '100%', opacity: 0.9 },
  tap: { width: '100%' },
  body: { flexDirection: 'row' },
  imgCol: {
    width: 128,
    minHeight: 152,
    position: 'relative',
    borderBottomLeftRadius: 16,
    overflow: 'hidden',
  },
  thumb: { ...StyleSheet.absoluteFillObject, backgroundColor: '#2a2620' },
  indexBadge: {
    position: 'absolute',
    top: 10,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  indexNo: { color: 'rgba(255,255,255,0.95)', fontFamily: F.display600, fontSize: 13, letterSpacing: 0.5 },
  content: { flex: 1, paddingVertical: 14, paddingRight: 14, paddingLeft: 12, justifyContent: 'center' },
  kicker: { fontFamily: F.body600, fontSize: 10, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 6 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, marginBottom: 6 },
  badgeT: { fontFamily: F.body600, fontSize: 9, textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { fontFamily: F.display600, fontSize: 16.5, lineHeight: 21, letterSpacing: -0.2 },
  desc: { fontFamily: F.body, fontSize: 13, lineHeight: 19, marginTop: 6 },
  specs: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  specChip: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, borderWidth: 1, maxWidth: '100%' },
  specText: { fontFamily: F.body500, fontSize: 10.5, letterSpacing: 0.2 },
  divider: { height: StyleSheet.hairlineWidth, width: '100%' },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 12, gap: 8 },
  addBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    maxWidth: '56%',
  },
  addBtnT: { fontFamily: F.body700, fontSize: 13, letterSpacing: 0.2 },
  addBtnInCart: {
    backgroundColor: Brand.mint,
    borderColor: Brand.mint,
  },
  brief: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingVertical: 8, paddingLeft: 8 },
  briefT: { fontFamily: F.body600, fontSize: 13 },
});
