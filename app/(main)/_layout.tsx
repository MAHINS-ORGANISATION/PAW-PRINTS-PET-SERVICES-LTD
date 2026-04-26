import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { Href, router } from 'expo-router';
import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DrawerContentScrollView, type DrawerContentComponentProps } from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { APP_NAME, LEGAL_NAME } from '@/constants/company';
import { Brand } from '@/constants/theme';
import { usePreferences } from '@/contexts/PreferencesContext';
import { F } from '@/hooks/useAppFonts';

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';
  const fg = isDark ? Brand.dark.text : Brand.light.text;
  const muted = isDark ? Brand.dark.muted : Brand.light.muted;
  const card = isDark ? '#1a222c' : '#fff';

  const go = (path: Href) => {
    props.navigation.closeDrawer();
    router.push(path);
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={{
        paddingTop: insets.top + 8,
        paddingBottom: Math.max(insets.bottom, 12) + 8,
        flexGrow: 1,
      }}
      style={{ backgroundColor: isDark ? Brand.dark.bg : Brand.light.bg }}>
      <View style={[styles.brand, { backgroundColor: card }]}>
        <View style={styles.brandIcon}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.brandLogo}
            contentFit="contain"
            accessibilityLabel={`${APP_NAME} logo`}
          />
        </View>
        <Text style={[styles.brandTitle, { color: fg, fontFamily: F.display }]}>{APP_NAME}</Text>
        <Text style={[styles.brandSub, { color: muted, fontFamily: F.body500 }]}>{LEGAL_NAME}</Text>
      </View>

      <View style={styles.menu}>
        <Row
          icon="home-outline"
          label="Home"
          fg={fg}
          muted={muted}
          onPress={() => go('/(main)/(tabs)' as Href)}
        />
        <Row
          icon="person-outline"
          label="Profile"
          fg={fg}
          muted={muted}
          onPress={() => go('/(main)/profile' as Href)}
        />
        <Row
          icon="settings-outline"
          label="Settings"
          fg={fg}
          muted={muted}
          onPress={() => go('/(main)/settings' as Href)}
        />
        <Row
          icon="mail-outline"
          label="Contact"
          fg={fg}
          muted={muted}
          onPress={() => go('/(main)/contact' as Href)}
        />
        <Row
          icon="document-text-outline"
          label="Privacy"
          fg={fg}
          muted={muted}
          onPress={() => go('/(main)/privacy' as Href)}
        />
        <Row
          icon="information-circle-outline"
          label="App info"
          fg={fg}
          muted={muted}
          onPress={() => go('/(main)/app-info' as Href)}
        />
      </View>
    </DrawerContentScrollView>
  );
}

function Row({
  icon,
  label,
  onPress,
  fg,
  muted,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  fg: string;
  muted: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.75 }]}
      android_ripple={{ color: 'rgba(15,76,92,0.12)' }}>
      <Ionicons name={icon} size={22} color={Brand.primary} />
      <View style={styles.rowText}>
        <Text style={{ color: fg, fontSize: 16, fontFamily: F.body500 }}>{label}</Text>
        <Text style={{ color: muted, fontSize: 12, fontFamily: F.body, marginTop: 2 }}>Open</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  brand: { marginHorizontal: 12, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: 'rgba(15,76,92,0.12)' },
  brandIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(15,76,92,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    overflow: 'hidden',
    padding: 6,
  },
  brandLogo: { width: '100%', height: '100%' },
  brandTitle: { fontSize: 20, letterSpacing: -0.3 },
  brandSub: { fontSize: 11, marginTop: 4, lineHeight: 15 },
  menu: { marginTop: 20, paddingHorizontal: 8, gap: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  rowText: { flex: 1 },
});

export default function MainDrawerLayout() {
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';

  return (
    <Drawer
      drawerContent={(p) => <CustomDrawerContent {...p} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 312,
          backgroundColor: isDark ? Brand.dark.bg : Brand.light.bg,
        },
      }}>
      <Drawer.Screen name="(tabs)" options={{ title: 'Home' }} />
      <Drawer.Screen name="profile" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="settings" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="contact" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="privacy" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="app-info" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="blog/[id]" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="product/[id]" options={{ drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="service/[id]" options={{ drawerItemStyle: { display: 'none' } }} />
    </Drawer>
  );
}
