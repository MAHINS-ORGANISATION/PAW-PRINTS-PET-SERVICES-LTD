import { ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { OrderProvider } from '@/contexts/OrderContext';
import { PreferencesProvider, usePreferences } from '@/contexts/PreferencesContext';
import { ProfileProvider } from '@/contexts/ProfileContext';
import { useAppFonts } from '@/hooks/useAppFonts';
import { makeNavTheme } from '@/lib/navigationTheme';

export const unstable_settings = {
  anchor: '(main)',
};

function NavRoot() {
  const { resolvedScheme } = usePreferences();
  const navTheme = makeNavTheme(resolvedScheme);

  return (
    <ThemeProvider value={navTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(main)" />
      </Stack>
      <StatusBar style={resolvedScheme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const { loaded } = useAppFonts();

  if (!loaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PreferencesProvider>
          <ProfileProvider>
            <OrderProvider>
              <NavRoot />
            </OrderProvider>
          </ProfileProvider>
        </PreferencesProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
