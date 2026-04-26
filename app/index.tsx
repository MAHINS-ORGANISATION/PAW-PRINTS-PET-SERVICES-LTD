import { Redirect } from 'expo-router';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { OnboardingFlow } from '@/components/p3/OnboardingFlow';
import { Brand } from '@/constants/theme';
import { useOnboardingState } from '@/hooks/useOnboardingState';

export default function Index() {
  const { done, complete, ready } = useOnboardingState();

  if (!ready) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator size="large" color={Brand.goldLight} />
      </View>
    );
  }

  if (!done) {
    return <OnboardingFlow onDone={complete} />;
  }

  return <Redirect href="/(main)/(tabs)" />;
}

const styles = StyleSheet.create({
  boot: { flex: 1, backgroundColor: Brand.dark.bg, alignItems: 'center', justifyContent: 'center' },
});
