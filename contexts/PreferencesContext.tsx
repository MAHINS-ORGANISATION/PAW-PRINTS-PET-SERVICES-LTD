import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';

import { SK, ThemePref } from '@/lib/storageKeys';

type Ctx = {
  themePref: ThemePref;
  setThemePref: (p: ThemePref) => void;
  resolvedScheme: 'light' | 'dark';
};

const PreferencesContext = createContext<Ctx | null>(null);

function resolve(scheme: ColorSchemeName, pref: ThemePref): 'light' | 'dark' {
  if (pref === 'system') {
    return scheme === 'dark' ? 'dark' : 'light';
  }
  return pref;
}

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [themePref, setThemePrefState] = useState<ThemePref>('system');
  const [osScheme, setOsScheme] = useState<ColorSchemeName>(Appearance.getColorScheme());

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(SK.themePref);
      if (raw === 'light' || raw === 'dark' || raw === 'system') {
        setThemePrefState(raw);
      }
    })();
  }, []);

  const setThemePref = useCallback((p: ThemePref) => {
    setThemePrefState(p);
    void AsyncStorage.setItem(SK.themePref, p);
  }, []);

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => setOsScheme(colorScheme));
    return () => sub.remove();
  }, []);

  const resolvedScheme = resolve(osScheme, themePref);

  const value = useMemo(
    () => ({ themePref, setThemePref, resolvedScheme }),
    [themePref, setThemePref, resolvedScheme]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const c = useContext(PreferencesContext);
  if (!c) throw new Error('usePreferences must be used within PreferencesProvider');
  return c;
}
