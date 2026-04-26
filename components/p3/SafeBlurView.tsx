import { BlurView, type BlurViewProps } from 'expo-blur';
import React from 'react';
import { Platform, View } from 'react-native';

type Props = BlurViewProps & { isDark: boolean };

/** Blur does not work on web the same as native; use a translucent fill instead. */
export function SafeBlurView({ isDark, style, children, ...blurProps }: Props) {
  if (Platform.OS === 'web') {
    return (
      <View
        style={[
          style,
          { backgroundColor: isDark ? 'rgba(5,6,8,0.88)' : 'rgba(255,255,255,0.86)' },
        ]}>
        {children}
      </View>
    );
  }
  return (
    <BlurView style={style} {...blurProps}>
      {children}
    </BlurView>
  );
}
