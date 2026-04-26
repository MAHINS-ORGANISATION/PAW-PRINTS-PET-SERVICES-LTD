import { Ionicons } from '@expo/vector-icons';
import { Href, Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { Brand, Elevation } from '@/constants/theme';
import { F } from '@/hooks/useAppFonts';

export type QuickActionItem = {
  href: Href;
  label: string;
  sub: string;
  icon: keyof typeof Ionicons.glyphMap;
  grad: readonly [string, string, string];
};

type Props = {
  items: QuickActionItem[];
  isDark: boolean;
};

/** Solid accent for icon + left rail (use middle stop from gradient) */
const accentOf = (g: readonly [string, string, string]) => g[1];

export function HomeQuickActions({ items, isDark }: Props) {
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const rowBg = isDark ? Brand.dark.card : Brand.light.card;
  const borderC = isDark ? Brand.dark.border : Brand.light.border;

  return (
    <View
      style={[
        styles.shell,
        {
          backgroundColor: isDark ? 'rgba(18,24,32,0.55)' : 'rgba(255,252,248,0.92)',
          borderColor: isDark ? Brand.dark.border : Brand.light.border,
        },
      ]}>
      <LinearGradient
        colors={isDark ? ['rgba(212,162,76,0.05)', 'transparent'] : ['rgba(255,255,255,0.6)', 'rgba(246,240,232,0.2)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.headRow}>
        <View style={styles.headLine} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.headTitle, { color: fg }]}>Quick actions</Text>
          <Text style={[styles.headSub, { color: m }]}>Choose a workflow</Text>
        </View>
      </View>

      <View style={styles.list}>
        {items.map((a, i) => {
          const ac = accentOf(a.grad);
          return (
            <Link href={a.href} key={a.label} asChild>
              <Pressable
                style={({ pressed }) => [pressed && { opacity: 0.92 }]}
                onPressIn={() => {
                  if (process.env.EXPO_OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }}
                android_ripple={{ color: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(10,61,74,0.08)' }}>
                <Animated.View
                  entering={FadeInUp.delay(40 * i).duration(400)}
                  style={[
                    styles.row,
                    {
                      backgroundColor: rowBg,
                      borderColor: borderC,
                    },
                    Elevation.soft,
                  ]}>
                  <View style={[styles.rail, { backgroundColor: ac }]} />
                  <View style={[styles.iconBox, { backgroundColor: ac + (isDark ? '28' : '16') }]}>
                    <Ionicons name={a.icon} size={22} color={ac} />
                  </View>
                  <View style={styles.copy}>
                    <Text style={[styles.title, { color: fg }]} numberOfLines={1}>
                      {a.label}
                    </Text>
                    <Text style={[styles.sub, { color: m }]} numberOfLines={2}>
                      {a.sub}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={m} style={styles.chev} />
                </Animated.View>
              </Pressable>
            </Link>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    marginBottom: 4,
    overflow: 'hidden',
  },
  headRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  headLine: {
    width: 3,
    height: 32,
    borderRadius: 2,
    backgroundColor: Brand.copper,
    ...Platform.select({
      ios: { boxShadow: `0px 1px 4px rgba(184, 87, 58, 0.3)` },
      default: {},
    }),
  },
  headTitle: {
    fontFamily: F.display600,
    fontSize: 16,
    letterSpacing: -0.2,
  },
  headSub: {
    fontFamily: F.body,
    fontSize: 12.5,
    marginTop: 2,
    lineHeight: 17,
  },
  list: {
    width: '100%',
    gap: 10,
  },
  row: {
    width: '100%',
    minHeight: 76,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12,
    paddingVertical: 12,
    paddingLeft: 0,
    overflow: 'hidden',
  },
  rail: {
    width: 3,
    alignSelf: 'stretch',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    marginRight: 10,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  copy: { flex: 1, minWidth: 0, paddingRight: 4 },
  title: { fontFamily: F.display600, fontSize: 16, letterSpacing: -0.2 },
  sub: { fontFamily: F.body, fontSize: 12.5, lineHeight: 18, marginTop: 3 },
  chev: { marginLeft: 4 },
});
