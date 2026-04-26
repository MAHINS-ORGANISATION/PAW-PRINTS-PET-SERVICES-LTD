import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

import { SK } from '@/lib/storageKeys';

export function useOnboardingState() {
  const [done, setDone] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const v = await AsyncStorage.getItem(SK.onboarding);
      setDone(v === '1');
    })();
  }, []);

  const complete = useCallback(async () => {
    await AsyncStorage.setItem(SK.onboarding, '1');
    setDone(true);
  }, []);

  return {
    done,
    complete,
    ready: done !== null,
  };
}
