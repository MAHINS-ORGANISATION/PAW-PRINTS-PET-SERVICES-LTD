import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { PRIVACY_POLICY } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';

export default function PrivacyScreen() {
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const fg = isDark ? Brand.dark.text : Brand.light.text;

  return (
    <ScreenScroll>
      <TopBar title="Privacy" subtitle="In-app policy" />
      <Text style={[styles.body, { color: fg, fontFamily: F.body, lineHeight: 24 }]}>{PRIVACY_POLICY}</Text>
      <Text style={{ color: m, fontFamily: F.body, fontSize: 13, marginTop: 16, lineHeight: 20 }}>
        This is an informational notice inside the app and does not replace independent legal advice.
      </Text>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  body: { fontSize: 15, marginTop: 4 },
});
