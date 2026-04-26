import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { Brand } from '@/constants/theme';
import { emptyProfile, useProfile } from '@/contexts/ProfileContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';
import type { UserProfile } from '@/types/profile';
import { EMOJI_AVATAR_OPTIONS } from '@/types/profile';

export default function ProfileScreen() {
  const { profile, save, clear } = useProfile();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const [form, setForm] = useState<UserProfile>(profile ?? emptyProfile());

  useEffect(() => {
    setForm(profile ?? emptyProfile());
  }, [profile]);

  const set = (k: keyof UserProfile, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const onSave = async () => {
    if (!form.displayName.trim() || !form.email.trim()) {
      Alert.alert('Required', 'Please add at least your name and email.');
      return;
    }
    await save(form);
    Alert.alert('Saved', 'Your profile is kept in local storage on this device only.');
  };

  const onDelete = () => {
    Alert.alert('Delete profile?', 'This removes the profile from this device.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await clear();
          setForm(emptyProfile());
        },
      },
    ]);
  };

  return (
    <ScreenScroll keyboardAvoid>
      <TopBar title="Profile" subtitle="Stored only on this device" />
      <View style={styles.avatarWrap}>
        <LinearGradient colors={['#0F4C5C', '#1a6b7f']} style={styles.avatarRing}>
          <Text style={styles.emoji}>{form.avatarEmoji}</Text>
        </LinearGradient>
      </View>
      <Text style={{ color: m, fontFamily: F.body, textAlign: 'center', marginBottom: 12 }}>
        Tap an emoji below for your picture
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.emojis}>
        {EMOJI_AVATAR_OPTIONS.map((e) => (
          <Pressable key={e} onPress={() => set('avatarEmoji', e)} style={styles.emojiBtn}>
            <Text style={{ fontSize: 28 }}>{e}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Field label="Display name *" value={form.displayName} onChange={(t) => set('displayName', t)} fg={fg} m={m} isDark={isDark} />
      <Field label="Email *" value={form.email} onChange={(t) => set('email', t)} fg={fg} m={m} isDark={isDark} keyboard="email-address" />
      <Field label="Phone" value={form.phone} onChange={(t) => set('phone', t)} fg={fg} m={m} isDark={isDark} keyboard="phone-pad" />
      <Field label="Company" value={form.company} onChange={(t) => set('company', t)} fg={fg} m={m} isDark={isDark} />
      <Field label="Address line" value={form.addressLine} onChange={(t) => set('addressLine', t)} fg={fg} m={m} isDark={isDark} multiline />

      <Pressable style={({ pressed }) => [styles.primary, pressed && { opacity: 0.9 }]} onPress={onSave}>
        <Text style={{ color: '#fff', fontFamily: F.body700, fontSize: 16 }}>Save profile</Text>
      </Pressable>
      {profile ? (
        <Pressable style={({ pressed }) => [styles.danger, pressed && { opacity: 0.9 }]} onPress={onDelete}>
          <Text style={{ color: '#ff6b6b', fontFamily: F.body700, fontSize: 16 }}>Delete profile</Text>
        </Pressable>
      ) : null}
    </ScreenScroll>
  );
}

function Field({
  label,
  value,
  onChange,
  fg,
  m,
  isDark,
  multiline,
  keyboard,
}: {
  label: string;
  value: string;
  onChange: (t: string) => void;
  fg: string;
  m: string;
  isDark: boolean;
  multiline?: boolean;
  keyboard?: 'email-address' | 'phone-pad';
}) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{ color: m, fontFamily: F.body500, fontSize: 12, marginBottom: 6 }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        multiline={multiline}
        keyboardType={keyboard}
        placeholderTextColor={m}
        style={{
          borderWidth: 1,
          borderColor: isDark ? '#2a2f3a' : '#e0d6ce',
          borderRadius: 12,
          padding: 12,
          color: fg,
          fontFamily: F.body,
          minHeight: multiline ? 72 : 48,
          textAlignVertical: multiline ? 'top' : 'center',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignSelf: 'center', marginBottom: 8 },
  avatarRing: {
    width: 104,
    height: 104,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 52 },
  emojis: { gap: 10, paddingVertical: 8, marginBottom: 8 },
  emojiBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(15,76,92,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: Brand.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  danger: { paddingVertical: 16, alignItems: 'center', marginTop: 8 },
});
