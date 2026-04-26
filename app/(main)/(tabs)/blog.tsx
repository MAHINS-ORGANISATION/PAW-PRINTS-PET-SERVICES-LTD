import { Href, router } from 'expo-router';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { Card, ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { BLOG_POSTS } from '@/data/blog';
import { F } from '@/hooks/useAppFonts';

export default function BlogListScreen() {
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const m = isDark ? Brand.dark.muted : Brand.light.muted;

  return (
    <ScreenScroll>
      <TopBar title="Blog" subtitle="Notes from the trade floor" />
      {BLOG_POSTS.map((post, i) => (
        <Animated.View key={post.id} entering={FadeInUp.delay(50 * i).duration(400)}>
          <Pressable
            onPress={() => {
              void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push(`/(main)/blog/${post.id}` as Href);
            }}>
            <Card
              style={[
                styles.card,
                { borderLeftWidth: 4, borderLeftColor: post.accent, borderColor: isDark ? Brand.dark.border : Brand.light.border, padding: 0 },
              ]}>
              <Image source={post.image} style={styles.cover} contentFit="cover" />
              <View style={styles.in}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <View style={[styles.tag, { backgroundColor: post.accent + '2A' }]}>
                    <Text style={{ color: post.accent, fontFamily: F.body600, fontSize: 10, letterSpacing: 0.6, textTransform: 'uppercase' }}>{post.tag}</Text>
                  </View>
                  <Text style={{ color: m, fontFamily: F.body, fontSize: 12 }}>{post.date} · {post.readTime}</Text>
                </View>
                <Text style={{ color: fg, fontFamily: F.display600, fontSize: 20, lineHeight: 25 }}>{post.title}</Text>
                <Text
                  style={{ color: m, fontFamily: F.body, fontSize: 14, marginTop: 8, lineHeight: 20 }}
                  numberOfLines={3}>
                  {post.excerpt}
                </Text>
                <Text style={{ color: Brand.copper, fontFamily: F.body700, fontSize: 14, marginTop: 12 }}>Read feature →</Text>
              </View>
            </Card>
          </Pressable>
        </Animated.View>
      ))}
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 16, overflow: 'hidden' },
  cover: { width: '100%', height: 160, backgroundColor: '#ddd' },
  in: { padding: 16 },
  tag: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
});
