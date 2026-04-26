import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { SK } from '@/lib/storageKeys';
import { emptyProfile, isProfileComplete, type UserProfile } from '@/types/profile';

function normalizeProfile(raw: unknown): UserProfile {
  const p = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  return {
    displayName: String(p.displayName ?? ''),
    email: String(p.email ?? ''),
    phone: String(p.phone ?? ''),
    company: String(p.company ?? ''),
    avatarEmoji: typeof p.avatarEmoji === 'string' && p.avatarEmoji.trim() ? p.avatarEmoji : '🧑',
    addressLine: String(p.addressLine ?? ''),
  };
}

type Ctx = {
  profile: UserProfile | null;
  hydrated: boolean;
  save: (p: UserProfile) => Promise<void>;
  clear: () => Promise<void>;
  hasCompleteProfile: boolean;
};

const ProfileContext = createContext<Ctx | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SK.profile);
        if (raw) {
          const p = normalizeProfile(JSON.parse(raw) as unknown);
          setProfile(p);
        }
      } catch {
        setProfile(null);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  const save = useCallback(async (p: UserProfile) => {
    setProfile(p);
    await AsyncStorage.setItem(SK.profile, JSON.stringify(p));
  }, []);

  const clear = useCallback(async () => {
    setProfile(null);
    await AsyncStorage.removeItem(SK.profile);
  }, []);

  const hasCompleteProfile = isProfileComplete(profile);

  const value = useMemo(
    () => ({ profile, hydrated, save, clear, hasCompleteProfile }),
    [profile, hydrated, save, clear, hasCompleteProfile]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const c = useContext(ProfileContext);
  if (!c) throw new Error('useProfile must be used within ProfileProvider');
  return c;
}

export { emptyProfile };
