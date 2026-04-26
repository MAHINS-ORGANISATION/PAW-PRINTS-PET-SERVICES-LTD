import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand } from '@/constants/theme';
import { useOptionalTabBarHeight } from '@/hooks/useOptionalTabBarHeight';
import { usePreferences } from '@/contexts/PreferencesContext';

const MAX_CONTENT_WIDTH = 720;

export function ScreenScroll({
  children,
  style,
  noTopPadding,
  keyboardAvoid,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  noTopPadding?: boolean;
  /** Wraps the screen so focused fields stay visible when the keyboard opens (e.g. Profile). */
  keyboardAvoid?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const tabBarH = useOptionalTabBarHeight();
  const { width: windowWidth } = useWindowDimensions();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const colors: [string, string, string] = isDark
    ? [Brand.dark.bg, Brand.dark.bgAlt, Brand.dark.bg]
    : [Brand.light.bg, Brand.light.bgAlt, Brand.light.bg];

  /** Top safe area is applied by TopBar on most screens; keep a small rhythm gap only. */
  const paddingTop = noTopPadding ? 0 : 8;
  /** Tab screens: tab bar already clears system nav; stack screens: use device inset. */
  const paddingBottom = tabBarH > 0 ? tabBarH + 12 : Math.max(insets.bottom, 12) + 8;

  const scroll = (
    <LinearGradient colors={colors} style={styles.flex}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop,
            paddingBottom,
            maxWidth: Math.min(windowWidth, MAX_CONTENT_WIDTH),
            width: '100%',
            alignSelf: 'center',
          },
          style,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}>
        {children}
      </ScrollView>
    </LinearGradient>
  );

  if (keyboardAvoid) {
    return (
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top + 8 : 0}>
        {scroll}
      </KeyboardAvoidingView>
    );
  }

  return scroll;
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? Brand.dark.card : Brand.light.card,
          borderColor: isDark ? Brand.dark.border : Brand.light.border,
        },
        style,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { paddingHorizontal: 20, flexGrow: 1 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    boxShadow: '0px 6px 16px rgba(6, 16, 24, 0.1)',
    elevation: 4,
  },
});
