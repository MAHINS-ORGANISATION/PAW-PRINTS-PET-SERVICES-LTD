import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import { Brand } from '@/constants/theme';

export function makeNavTheme(resolved: 'light' | 'dark'): Theme {
  if (resolved === 'dark') {
    return {
      ...DarkTheme,
      colors: {
        ...DarkTheme.colors,
        primary: Brand.gold,
        background: Brand.dark.bg,
        card: Brand.dark.card,
        text: Brand.dark.text,
        border: 'rgba(255,255,255,0.1)',
        notification: Brand.gold,
      },
    };
  }
  return {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: Brand.primary,
      background: Brand.light.bg,
      card: Brand.light.card,
      text: Brand.light.text,
      border: Brand.light.border,
      notification: Brand.copper,
    },
  };
}
