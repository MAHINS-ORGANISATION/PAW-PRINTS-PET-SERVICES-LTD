import Constants from 'expo-constants';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { APP_NAME, APP_INFO_BODY, LEGAL_NAME, SECTOR } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';

export default function AppInfoScreen() {
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <ScreenScroll>
      <TopBar title="App info" subtitle="About this build" />
      <View style={styles.badge}>
        <Text style={{ color: Brand.primary, fontFamily: F.display, fontSize: 28, letterSpacing: -0.5 }}>{APP_NAME}</Text>
        <Text style={{ color: m, fontFamily: F.body, marginTop: 4 }}>Version {version}</Text>
      </View>
      <Card>
        <Text style={{ color: m, fontFamily: F.body500, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Company
        </Text>
        <Text style={{ color: fg, fontFamily: F.body700, fontSize: 16, marginTop: 6 }}>{LEGAL_NAME}</Text>
        <Text style={{ color: m, fontFamily: F.body, fontSize: 14, marginTop: 4 }}>{SECTOR}</Text>
      </Card>
      <Text style={{ color: fg, fontFamily: F.body, fontSize: 15, lineHeight: 24, marginTop: 16 }}>{APP_INFO_BODY}</Text>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  badge: { marginBottom: 16, alignItems: 'center' },
});
