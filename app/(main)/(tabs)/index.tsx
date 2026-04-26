import { Ionicons } from '@expo/vector-icons';
import { Href, router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type TextStyle } from 'react-native';
import Animated, { FadeIn, FadeInRight } from 'react-native-reanimated';

import { HomeQuickActions, type QuickActionItem } from '@/components/p3/HomeQuickActions';
import { Card, ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { APP_NAME, IMAGES, LEGAL_NAME, SECTOR } from '@/constants/company';
import { Brand, Gradients } from '@/constants/theme';
import { featuredServiceIds, SERVICES } from '@/data/catalog';
import { getFeaturedBlogs } from '@/data/blog';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';

const quickActions: QuickActionItem[] = [
  {
    href: '/(main)/(tabs)/order' as Href,
    label: 'New request',
    sub: 'Build lines, units, notes — then export a trade PDF',
    icon: 'receipt',
    grad: ['#0A3D4A', '#1B5F6B', '#2D8B7A'] as const,
  },
  {
    href: '/(main)/(tabs)/products' as Href,
    label: 'Catalogue',
    sub: 'Browse wholesale product lines to add to your sheet',
    icon: 'cube',
    grad: ['#1E2A4A', '#5B4B8A', '#8B6BB0'] as const,
  },
  {
    href: '/(main)/(tabs)/services' as Href,
    label: 'Services',
    sub: 'Advisory, cadence, and trade programmes',
    icon: 'briefcase',
    grad: ['#3D1525', '#B8573A', '#D4A24C'] as const,
  },
  {
    href: '/(main)/contact' as Href,
    label: 'Contact',
    sub: 'Email, hours, and quick answers in one place',
    icon: 'mail',
    grad: ['#0A1A28', '#0A3D4A', '#1B5F6B'] as const,
  },
];

export default function HomeScreen() {
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const featuredServices = featuredServiceIds
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((x): x is NonNullable<typeof x> => x != null);
  const featuredBlogs = getFeaturedBlogs();

  return (
    <ScreenScroll>
      <TopBar title={APP_NAME} subtitle={LEGAL_NAME} />
      <View style={styles.hero}>
        <Image source={IMAGES.wholesale} style={StyleSheet.absoluteFill} contentFit="cover" />
        <LinearGradient
          colors={isDark ? ['transparent', 'rgba(7,10,13,0.2)', 'rgba(7,10,13,0.95)'] : ['rgba(10,61,74,0.2)', 'rgba(246,240,232,0.4)', '#F6F0E8']}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={[...Gradients.hero]}
          style={[StyleSheet.absoluteFill, { opacity: isDark ? 0.45 : 0.28 }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <Animated.View entering={FadeIn.duration(420)} style={styles.heroIn}>
          <View style={styles.pillRow}>
            <View style={styles.pill}>
              <Text style={styles.pillT}>{SECTOR}</Text>
            </View>
          </View>
          <Text style={styles.h1}>Trade ordering, reimagined.</Text>
          <Text style={styles.p}>
            {APP_NAME} keeps wholesale requests legible: structured lines, units, and a PDF you control—without listing prices
            in-app.
          </Text>
        </Animated.View>
      </View>

      <HomeQuickActions items={quickActions} isDark={isDark} />

      <View style={styles.rowHead}>
        <Text style={[styles.sectionLabel, { color: m, marginBottom: 0 }]}>Featured services</Text>
        <Pressable
          onPress={() => {
            void Haptics.selectionAsync();
            router.push('/(main)/(tabs)/services' as Href);
          }}>
          <Text style={{ color: Brand.copper, fontFamily: F.body600, fontSize: 14 }}>See all</Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll} snapToInterval={280} decelerationRate="fast">
        {featuredServices.map((s, i) => (
          <Pressable
            key={s.id}
            onPress={() => {
              void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push(`/(main)/service/${s.id}` as Href);
            }}>
            <Animated.View entering={FadeInRight.delay(40 * i).duration(400)} style={styles.fsCard}>
              <Image source={s.image} style={styles.fsImg} contentFit="cover" />
              <LinearGradient
                colors={['transparent', 'rgba(7,10,13,0.8)']}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.fsText}>
                {s.badge ? (
                  <View style={[styles.badge, { backgroundColor: s.accent + 'E6' }]}>
                    <Text style={{ color: '#fff', fontFamily: F.body600, fontSize: 10 }}>{s.badge}</Text>
                  </View>
                ) : null}
                <Text style={styles.fsTitle} numberOfLines={2}>
                  {s.name}
                </Text>
                <Text style={styles.fsEx} numberOfLines={2}>
                  {s.description}
                </Text>
              </View>
            </Animated.View>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.rowHead}>
        <Text style={[styles.sectionLabel, { color: m, marginBottom: 0 }]}>From the journal</Text>
        <Pressable
          onPress={() => {
            void Haptics.selectionAsync();
            router.push('/(main)/(tabs)/blog' as Href);
          }}>
          <Text style={{ color: Brand.copper, fontFamily: F.body600, fontSize: 14 }}>View blog</Text>
        </Pressable>
      </View>
      {featuredBlogs.map((b, i) => (
        <Pressable
          key={b.id}
          onPress={() => {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push(`/(main)/blog/${b.id}` as Href);
          }}>
          <Animated.View entering={FadeIn.delay(30 * i)}>
            <Card
              style={[
                styles.blogCard,
                { borderLeftWidth: 4, borderLeftColor: b.accent, borderColor: isDark ? Brand.dark.border : Brand.light.border },
              ]}>
              <View style={styles.blogRow}>
                <Image source={b.image} style={styles.blogThumb} contentFit="cover" />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: b.accent, fontFamily: F.body600, fontSize: 11, letterSpacing: 0.6, textTransform: 'uppercase' }}>{b.tag}</Text>
                  <Text style={{ color: fg, fontFamily: F.display600, fontSize: 18, lineHeight: 22, marginTop: 4 }} numberOfLines={2}>
                    {b.title}
                  </Text>
                  <Text style={{ color: m, fontFamily: F.body, fontSize: 13, marginTop: 6 }} numberOfLines={2}>
                    {b.excerpt}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={m} />
              </View>
            </Card>
          </Animated.View>
        </Pressable>
      ))}

      <View style={{ height: 8 }} />
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 300,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
    boxShadow: '0px 12px 20px rgba(0, 0, 0, 0.2)',
    elevation: 8,
  },
  heroIn: { flex: 1, justifyContent: 'flex-end', padding: 20 },
  pillRow: { marginBottom: 10 },
  pill: { alignSelf: 'flex-start', backgroundColor: 'rgba(0,0,0,0.25)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  pillT: { color: Brand.goldLight, fontFamily: F.body700, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' },
  h1: {
    color: '#fff',
    fontSize: 30,
    lineHeight: 34,
    fontFamily: F.display,
    letterSpacing: -0.6,
    marginBottom: 10,
    textShadow: '0px 2px 8px rgba(0,0,0,0.45)',
  } as TextStyle,
  p: {
    color: 'rgba(255,255,255,0.94)',
    fontSize: 15,
    lineHeight: 22,
    fontFamily: F.body,
    maxWidth: 340,
    textShadow: '0px 1px 4px rgba(0,0,0,0.35)',
  } as TextStyle,
  sectionLabel: { fontFamily: F.body600, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.1, marginBottom: 12, marginTop: 8 },
  rowHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, marginBottom: 10 },
  hScroll: { gap: 12, paddingRight: 20 },
  fsCard: { width: 280, height: 200, borderRadius: 20, overflow: 'hidden' },
  fsImg: { ...StyleSheet.absoluteFillObject, backgroundColor: '#333' },
  fsText: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 14 },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginBottom: 6 },
  fsTitle: { color: '#fff', fontFamily: F.body700, fontSize: 17, lineHeight: 20 },
  fsEx: { color: 'rgba(255,255,255,0.88)', fontFamily: F.body, fontSize: 13, marginTop: 4, lineHeight: 18 },
  blogCard: { marginBottom: 12, padding: 0, overflow: 'hidden' },
  blogRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  blogThumb: { width: 88, height: 88, borderRadius: 14, backgroundColor: '#ddd' },
});
