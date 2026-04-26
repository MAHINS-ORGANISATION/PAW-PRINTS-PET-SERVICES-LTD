import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';

export function TopBar({
  title,
  subtitle,
  right,
  back,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  back?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;

  const openMenu = () => navigation.dispatch(DrawerActions.openDrawer());

  return (
    <View style={[styles.row, { paddingTop: insets.top + 6, backgroundColor: 'transparent' }]}>
      <Pressable
        hitSlop={10}
        onPress={() => (back ? router.back() : openMenu())}
        style={({ pressed }) => [styles.btn, { opacity: pressed ? 0.7 : 1 }]}>
        <Ionicons name={back ? 'arrow-back' : 'menu'} size={26} color={fg} />
      </Pressable>
      <View style={styles.mid}>
        <Text style={[styles.t, { color: fg, fontFamily: F.display }]} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={{ color: m, fontSize: 12, fontFamily: F.body500, marginTop: 2 }} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 10,
    paddingHorizontal: 4,
  },
  btn: { padding: 8, borderRadius: 12, marginRight: 4 },
  mid: { flex: 1 },
  t: { fontSize: 22, letterSpacing: -0.4 },
  right: { minWidth: 40, alignItems: 'flex-end' },
});
