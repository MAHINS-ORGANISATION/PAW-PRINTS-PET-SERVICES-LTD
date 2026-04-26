import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Brand, Elevation } from '@/constants/theme';
import { F } from '@/hooks/useAppFonts';

type Variant = 'product' | 'service';

const copy: Record<Variant, { title: string; body: string; icon: keyof typeof Ionicons.glyphMap; grad: [string, string, string] }> = {
  product: {
    title: 'Product catalogue',
    body: 'Lines are request-ready. Open a brief for specifications, or add a line to your sheet in one tap — pricing stays off-app.',
    icon: 'cube',
    grad: ['#0A3D4A', '#1B5F6B', '#0F4C4C'],
  },
  service: {
    title: 'Service scope',
    body: 'Engagements and programmes are confirmed with your team offline. Use this list to shortlist what to reference in your order notes.',
    icon: 'briefcase',
    grad: ['#3D1520', '#8B4A3A', '#B8863A'],
  },
};

export function CatalogListIntro({ variant, isDark, count }: { variant: Variant; isDark: boolean; count: number }) {
  const c = copy[variant];
  const border = isDark ? Brand.dark.border : Brand.light.border;
  return (
    <View style={[styles.shell, { borderColor: border, backgroundColor: isDark ? 'rgba(18,24,32,0.5)' : Brand.light.cardGlass, ...Elevation.soft }]}>
      <LinearGradient colors={c.grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.iconBlob}>
        <Ionicons name={c.icon} size={24} color="rgba(255,255,255,0.95)" />
      </LinearGradient>
      <View style={styles.txt}>
        <View style={styles.titleRow}>
          <Text style={[styles.t, { color: isDark ? Brand.dark.text : Brand.light.text }]}>{c.title}</Text>
          <View style={[styles.count, { backgroundColor: isDark ? 'rgba(212,162,76,0.12)' : 'rgba(10,61,74,0.08)' }]}>
            <Text style={{ color: Brand.copper, fontFamily: F.body600, fontSize: 11 }}>{count} active</Text>
          </View>
        </View>
        <Text style={[styles.p, { color: isDark ? Brand.dark.muted : Brand.light.muted }]}>{c.body}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    marginBottom: 18,
    flexDirection: 'row',
    gap: 14,
  },
  iconBlob: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txt: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6 },
  t: { fontFamily: F.display600, fontSize: 16, flex: 1, letterSpacing: -0.2 },
  count: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  p: { fontFamily: F.body, fontSize: 13, lineHeight: 19 },
});
