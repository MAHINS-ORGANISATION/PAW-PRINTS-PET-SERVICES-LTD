import { usePreferences } from '@/contexts/PreferencesContext';

/** Reflects the user’s app theme (system / light / dark), not only OS appearance. */
export function useColorScheme() {
  return usePreferences().resolvedScheme;
}
