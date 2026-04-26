import {
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';
import {
  SpaceGrotesk_600SemiBold,
  SpaceGrotesk_700Bold,
} from '@expo-google-fonts/space-grotesk';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export function useAppFonts() {
  const [loaded, err] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
  });

  useEffect(() => {
    if (loaded || err) {
      void SplashScreen.hideAsync();
    }
  }, [loaded, err]);

  return { loaded: loaded && !err, err };
}

/** Space Grotesk for display, Outfit for UI + body. */
export const F = {
  display: 'SpaceGrotesk_700Bold',
  display600: 'SpaceGrotesk_600SemiBold',
  body: 'Outfit_400Regular',
  body500: 'Outfit_500Medium',
  body600: 'Outfit_600SemiBold',
  body700: 'Outfit_700Bold',
} as const;
