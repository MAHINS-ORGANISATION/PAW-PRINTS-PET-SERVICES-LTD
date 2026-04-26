import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, router, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SafeBlurView } from '@/components/p3/SafeBlurView';
import { TopBar } from '@/components/p3/TopBar';
import { Card } from '@/components/p3/ScreenScroll';
import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { BLOG_POSTS, getBlogById } from '@/data/blog';
import { F } from '@/hooks/useAppFonts';
import { asSingleParam } from '@/lib/routeParams';

export default function BlogPostScreen() {
  const params = useLocalSearchParams();
  const id = asSingleParam((params as { id?: string | string[] }).id);
  const insets = useSafeAreaInsets();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;
  const bg = isDark ? Brand.dark.bg : Brand.light.bg;
  const post = id ? getBlogById(id) : undefined;
  const related = post ? BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2) : [];

  if (!post) {
    return (
      <View style={{ flex: 1, backgroundColor: bg, paddingHorizontal: 20 }}>
        <TopBar title="Not found" back />
        <Text style={{ color: m, fontFamily: F.body }}>This post is not available.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) + 16 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={{ height: 380 }}>
          <Image source={post.image} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={['transparent', isDark ? 'rgba(5,6,8,0.75)' : 'rgba(246,240,232,0.9)']}
            style={StyleSheet.absoluteFill}
          />
          <LinearGradient
            colors={[`${post.accent}AA`, 'transparent', 'transparent']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0.2 }}
          />
          <View style={{ paddingTop: 4, paddingHorizontal: 8, position: 'absolute', left: 0, right: 0, zIndex: 3 }}>
            <TopBar back title=" " />
          </View>
          <View style={styles.heroText}>
            <View style={[styles.tag, { backgroundColor: post.accent + 'E8' }]}>
              <Text style={styles.tagT}>{post.tag}</Text>
            </View>
            <Text style={styles.h1}>{post.title}</Text>
            <Text style={styles.meta}>
              {post.date} · {post.readTime}
            </Text>
          </View>
          <View style={styles.blurStrip} pointerEvents="none">
            <SafeBlurView
              isDark={isDark}
              intensity={isDark ? 22 : 38}
              tint={isDark ? 'dark' : 'light'}
              style={StyleSheet.absoluteFill}
            />
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, backgroundColor: bg }}>
          <View style={styles.punch}>
            <View style={[styles.vbar, { backgroundColor: post.accent }]} />
            <Text style={{ color: fg, fontFamily: F.body600, fontSize: 19, lineHeight: 30, flex: 1 }}>{post.pullQuote}</Text>
          </View>
          <Text style={{ color: fg, fontFamily: F.body, fontSize: 17, lineHeight: 29 }}>{post.content}</Text>
          {related.length ? (
            <>
              <Text style={[styles.subhead, { color: m, marginTop: 28, marginBottom: 12 }]}>Related on the journal</Text>
              {related.map((r) => (
                <Pressable
                  key={r.id}
                  onPress={() => {
                    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    router.replace(`/(main)/blog/${r.id}` as Href);
                  }}>
                  <Card
                    style={[
                      { marginBottom: 10, borderLeftWidth: 4, borderLeftColor: r.accent, paddingVertical: 12 },
                      { borderColor: isDark ? Brand.dark.border : Brand.light.border },
                    ]}>
                    <Text style={{ color: r.accent, fontFamily: F.body600, fontSize: 11, textTransform: 'uppercase' }}>{r.tag}</Text>
                    <Text style={{ color: fg, fontFamily: F.body700, fontSize: 16, marginTop: 6 }} numberOfLines={2}>
                      {r.title}
                    </Text>
                  </Card>
                </Pressable>
              ))}
            </>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  heroText: { position: 'absolute', left: 20, right: 20, bottom: 40, zIndex: 2 },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, marginBottom: 10 },
  tagT: { color: '#fff', fontFamily: F.body600, fontSize: 11, letterSpacing: 0.8, textTransform: 'uppercase' },
  h1: {
    color: '#fff',
    fontFamily: F.display,
    fontSize: 32,
    lineHeight: 36,
    textShadow: '0px 2px 12px rgba(0,0,0,0.45)',
    letterSpacing: -0.5,
  } as TextStyle,
  meta: { color: 'rgba(255,255,255,0.9)', fontFamily: F.body500, fontSize: 14, marginTop: 10 },
  blurStrip: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 44 },
  punch: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 20, marginTop: 4 },
  vbar: { width: 4, minHeight: 64, borderRadius: 2, marginTop: 4 },
  subhead: { fontFamily: F.body600, fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' },
});
