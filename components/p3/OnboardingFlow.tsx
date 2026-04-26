import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React, { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewToken,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { APP_NAME, IMAGES, LEGAL_NAME, SECTOR } from '@/constants/company';
import { Brand, Gradients } from '@/constants/theme';
import { F } from '@/hooks/useAppFonts';
import type { ImageSourcePropType } from 'react-native';
import type { ComponentProps } from 'react';

type IonIcon = ComponentProps<typeof Ionicons>['name'];

type OnboardingSlide = {
  key: string;
  title: string;
  body: string;
  image: ImageSourcePropType;
  grad: [string, string, string];
  icon: IonIcon;
};

const SLIDES: OnboardingSlide[] = [
  {
    key: '1',
    title: 'Wholesale, elevated',
    body: `${APP_NAME} is the mobile trade desk for ${LEGAL_NAME} — ${SECTOR.toLowerCase()} in a calmer rhythm.`,
    image: IMAGES.hero,
    grad: ['#0A3D4A', '#1B5F6B', '#2D8B7A'],
    icon: 'sparkles',
  },
  {
    key: '2',
    title: 'Line-sheet ordering',
    body: 'Build a professional request: quantities, units, and notes. Export a polished PDF when you are ready—no in-app prices.',
    image: IMAGES.logistics,
    grad: ['#1E2A4A', '#5B4B8A', '#8B6BB0'],
    icon: 'receipt',
  },
  {
    key: '3',
    title: 'Private by design',
    body: 'Optional profile and drafts stay on this device. No analytics, no background upload—just trade-grade clarity.',
    image: IMAGES.team,
    grad: ['#4A1D2A', '#B8573A', '#D4A24C'],
    icon: 'shield-checkmark',
  },
];

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<OnboardingSlide>);

function Dot({ i, scrollX, pageWidth }: { i: number; scrollX: SharedValue<number>; pageWidth: number }) {
  const style = useAnimatedStyle(() => ({
    width: interpolate(
      scrollX.value,
      [(i - 1) * pageWidth, i * pageWidth, (i + 1) * pageWidth],
      [7, 28, 7],
      Extrapolation.CLAMP
    ),
    opacity: interpolate(
      scrollX.value,
      [(i - 1) * pageWidth, i * pageWidth, (i + 1) * pageWidth],
      [0.35, 1, 0.35],
      Extrapolation.CLAMP
    ),
  }));
  return <Animated.View style={[styles.dot, style]} />;
}

export function OnboardingFlow({ onDone }: { onDone: () => void }) {
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const [ix, setIx] = useState(0);
  const scrollX = useSharedValue(0);
  const { width: pageWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const contentPadTop = Math.max(insets.top + 48, 72);
  const contentPadBottom = Math.max(insets.bottom + 96, 112);
  const footerPadBottom = Math.max(insets.bottom + 14, 20);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
    },
  });

  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    setIx(Math.round(x / pageWidth));
  };

  const onView = useCallback(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0]?.index != null) setIx(viewableItems[0].index);
  }, []);

  const goNext = () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (ix < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: ix + 1, animated: true });
    } else {
      onDone();
    }
  };

  return (
    <View style={styles.root}>
      <LinearGradient colors={['#050608', '#0A1218', '#050608']} style={StyleSheet.absoluteFill} />
      <AnimatedFlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onEnd}
        onViewableItemsChanged={onView}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        getItemLayout={(_, index) => ({ length: pageWidth, offset: pageWidth * index, index })}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <View style={{ width: pageWidth, flex: 1 }}>
            <Image source={item.image} style={StyleSheet.absoluteFill} contentFit="cover" />
            <LinearGradient colors={item.grad} style={[StyleSheet.absoluteFill, { opacity: 0.82 }]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
            <LinearGradient colors={['transparent', 'rgba(5,6,8,0.5)', 'rgba(5,6,8,0.96)']} style={StyleSheet.absoluteFill} />
            <View style={[styles.content, { paddingTop: contentPadTop, paddingBottom: contentPadBottom }]}>
              <View style={styles.iconRing}>
                <LinearGradient
                  colors={[...Gradients.cta]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.iconGrad}>
                  <Ionicons name={item.icon} size={40} color="#0A0E12" />
                </LinearGradient>
              </View>
              <Text style={styles.kicker}>
                {item.key} / 3
              </Text>
              <Text style={[styles.title, { maxWidth: Math.min(pageWidth - 48, 400) }]}>{item.title}</Text>
              <Text style={[styles.body, { maxWidth: Math.min(pageWidth - 48, 400) }]}>{item.body}</Text>
            </View>
          </View>
        )}
      />
      <View style={[styles.footer, { paddingBottom: footerPadBottom, paddingTop: 12 }]}>
        <View style={styles.dotsRow}>
          {SLIDES.map((_, i) => (
            <Dot key={i} i={i} scrollX={scrollX} pageWidth={pageWidth} />
          ))}
        </View>
        <Pressable style={({ pressed }) => [styles.btn, pressed && { transform: [{ scale: 0.98 }] }]} onPress={goNext}>
          <Text style={styles.btnText}>{ix < SLIDES.length - 1 ? 'Next' : 'Enter app'}</Text>
          <Ionicons name="arrow-forward-circle" size={26} color="#0A0E12" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#050608' },
  content: { flex: 1, paddingHorizontal: 24, justifyContent: 'flex-end' },
  iconRing: { marginBottom: 20, alignItems: 'center' },
  iconGrad: {
    width: 100,
    height: 100,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.35)',
  },
  kicker: { color: Brand.goldLight, fontSize: 12, fontFamily: F.body700, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 8 },
  title: { color: '#fff', fontSize: 32, lineHeight: 36, fontFamily: F.display, marginBottom: 12, letterSpacing: -0.6 },
  body: { color: 'rgba(255,255,255,0.92)', fontSize: 17, lineHeight: 25, fontFamily: F.body },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dotsRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.9)' },
  btn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Brand.goldLight, paddingVertical: 14, paddingHorizontal: 22, borderRadius: 999 },
  btnText: { color: '#0A0E12', fontSize: 16, fontFamily: F.body700 },
});
