import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { APP_NAME } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';
import type { ThemePref } from '@/lib/storageKeys';

const modes: { key: ThemePref; label: string; icon: keyof typeof Ionicons.glyphMap; desc: string }[] = [
  { key: 'system', label: 'System', icon: 'phone-portrait-outline', desc: 'Match the device' },
  { key: 'light', label: 'Light', icon: 'sunny-outline', desc: 'Warm paper tones' },
  { key: 'dark', label: 'Dark', icon: 'moon-outline', desc: 'Low glare' },
];

export default function SettingsScreen() {
  const { themePref, setThemePref, resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;

  return (
    <ScreenScroll>
      <TopBar title="Settings" subtitle="Appearance" />
      <Text style={{ color: m, fontFamily: F.body, marginBottom: 14, lineHeight: 20 }}>
        Choose how {APP_NAME} looks. Your choice is stored only on this device.
      </Text>
      {modes.map((mode) => {
        const on = themePref === mode.key;
        return (
          <Pressable key={mode.key} onPress={() => setThemePref(mode.key)}>
            <Card
              style={[
                styles.card,
                on && { borderColor: Brand.copper, borderWidth: 2, backgroundColor: isDark ? '#1a222c' : '#fff8f0' },
              ]}
            >
              <View style={styles.row}>
                <Ionicons name={mode.icon} size={26} color={on ? Brand.copper : Brand.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: fg, fontFamily: F.body700, fontSize: 17 }}>{mode.label}</Text>
                  <Text style={{ color: m, fontFamily: F.body, fontSize: 13, marginTop: 2 }}>{mode.desc}</Text>
                </View>
                {on ? <Ionicons name="checkmark-circle" size={24} color={Brand.copper} /> : null}
              </View>
            </Card>
          </Pressable>
        );
      })}
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12, paddingVertical: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
