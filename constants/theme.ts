import { Platform } from 'react-native';

/** Premium wholesale palette — deep teal, warm copper, gold light, night ink. */
export const Brand = {
  primary: '#0A3D4A',
  primaryBright: '#0F5C6E',
  primarySoft: '#1B7A8F',
  copper: '#B8573A',
  gold: '#D4A24C',
  goldLight: '#EBC76B',
  rose: '#C75D7A',
  violet: '#5B4B8A',
  mint: '#2D8B7A',
  light: {
    bg: '#F6F0E8',
    bgAlt: '#EDE5D8',
    card: '#FFFCF8',
    cardGlass: 'rgba(255,252,248,0.88)',
    text: '#141210',
    muted: '#5E5346',
    border: 'rgba(15, 76, 92, 0.12)',
  },
  dark: {
    bg: '#070A0D',
    bgAlt: '#0E1318',
    card: '#121820',
    text: '#F0EDE8',
    muted: '#9B948A',
    border: 'rgba(255,255,255,0.08)',
  },
} as const;

export const Gradients = {
  hero: ['#0A3D4A', '#1B5F6B', '#2D8B7A'] as const,
  sunset: ['#4A1D3A', '#B8573A', '#D4A24C'] as const,
  ocean: ['#0A1E2E', '#0A3D4A', '#1B7A8F'] as const,
  dawn: ['#1E2A4A', '#5B4B8A', '#8B6BB0'] as const,
  cta: ['#D4A24C', '#EBC76B', '#F5D88A'] as const,
} as const;

export const Elevation = {
  card: {
    boxShadow: '0px 8px 20px rgba(6, 16, 24, 0.12)',
    elevation: 6,
  },
  soft: {
    boxShadow: '0px 4px 12px rgba(10, 61, 74, 0.1)',
    elevation: 3,
  },
} as const;

export const Colors = {
  light: {
    text: Brand.light.text,
    background: Brand.light.bg,
    tint: Brand.primary,
    icon: '#5E5346',
    tabIconDefault: '#8A7A6A',
    tabIconSelected: Brand.copper,
  },
  dark: {
    text: Brand.dark.text,
    background: Brand.dark.bg,
    tint: Brand.gold,
    icon: '#9B948A',
    tabIconDefault: '#6B7684',
    tabIconSelected: Brand.gold,
  },
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
