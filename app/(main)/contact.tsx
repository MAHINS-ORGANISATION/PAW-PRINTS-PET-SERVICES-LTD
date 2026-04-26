import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Card, ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { APP_NAME, COMPANY_EMAIL, WORKING_HOURS } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';

const FAQ = [
  {
    q: 'Does the app show prices?',
    a: 'No. P3 Services is designed for clear order requests. Commercial terms are agreed outside the app.',
  },
  {
    q: 'Where is my profile stored?',
    a: 'Only in local storage on this device. Nothing is uploaded to our servers. If you put details in a PDF and share it, that is your choice.',
  },
  {
    q: 'How do I follow up on an order?',
    a: 'Use the contact email. Include your name and, if you have one, the reference from your PDF.',
  },
  {
    q: 'Can I use dark mode?',
    a: 'Yes — open the menu, go to Settings, and choose system, light, or dark.',
  },
] as const;

export default function ContactScreen() {
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const [open, setOpen] = useState<number | null>(0);

  const mail = () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    void Linking.openURL(`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(APP_NAME + ' enquiry')}`);
  };

  return (
    <ScreenScroll>
      <TopBar title="Contact" subtitle={APP_NAME} />
      <Pressable
        onPress={mail}
        style={({ pressed }) => [styles.mailCard, { opacity: pressed ? 0.92 : 1 }]}>
        <LinearGradient colors={['#E8B86D', '#f5d49a', '#E8B86D']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.lg}>
          <Ionicons name="mail" size={28} color="#0D1117" />
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#0D1117', fontFamily: F.body, fontSize: 12, opacity: 0.7 }}>Email</Text>
            <Text style={{ color: '#0D1117', fontFamily: F.body700, fontSize: 18, marginTop: 4 }}>{COMPANY_EMAIL}</Text>
            <Text style={{ color: '#0D1117', fontFamily: F.body, fontSize: 13, marginTop: 8, opacity: 0.8 }}>
              Tap to open your mail app
            </Text>
          </View>
        </LinearGradient>
      </Pressable>

      <Text style={{ color: m, fontFamily: F.body700, fontSize: 14, marginBottom: 10, marginTop: 8 }}>
        {WORKING_HOURS.label}
      </Text>
      <Card>
        {WORKING_HOURS.lines.map((line) => (
          <Text key={line} style={{ color: fg, fontFamily: F.body, fontSize: 15, marginBottom: 6 }}>
            · {line}
          </Text>
        ))}
      </Card>

      <Text style={{ color: m, fontFamily: F.body700, fontSize: 14, marginTop: 22, marginBottom: 10 }}>FAQ</Text>
      {FAQ.map((item, i) => (
        <Animated.View key={item.q} entering={FadeIn.delay(40 * i)}>
          <Pressable
            onPress={() => {
              void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setOpen((v) => (v === i ? null : i));
            }}>
            <Card style={styles.faq}>
              <View style={styles.faqRow}>
                <Text style={{ color: fg, fontFamily: F.body700, flex: 1, fontSize: 16 }}>{item.q}</Text>
                <Ionicons
                  name="chevron-down"
                  size={20}
                  color={m}
                  style={{ transform: [{ rotate: open === i ? '180deg' : '0deg' }] }}
                />
              </View>
              {open === i ? (
                <Text style={{ color: m, fontFamily: F.body, fontSize: 15, lineHeight: 22, marginTop: 10 }}>{item.a}</Text>
              ) : null}
            </Card>
          </Pressable>
        </Animated.View>
      ))}
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  mailCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 8 },
  lg: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 18, borderRadius: 16 },
  faq: { marginBottom: 10, paddingVertical: 12 },
  faqRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
