import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HapticTab } from '@/components/haptic-tab';
import { Brand } from '@/constants/theme';
import { useOrder } from '@/contexts/OrderContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { totalLineSheetUnits } from '@/lib/orderSheet';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { resolvedScheme } = usePreferences();
  const { lines } = useOrder();
  const isDark = resolvedScheme === 'dark';
  const tabActive = isDark ? Brand.gold : Brand.copper;
  const orderUnits = totalLineSheetUnits(lines);
  const orderBadge =
    orderUnits > 0 ? (orderUnits > 99 ? '99+' : String(orderUnits)) : undefined;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tabActive,
        tabBarInactiveTintColor: isDark ? '#6B7684' : '#8A7A6A',
        tabBarStyle: {
          backgroundColor: isDark ? '#121820' : '#FFFCF8',
          borderTopColor: isDark ? '#2a2f3a' : '#e8ddd4',
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, Platform.OS === 'android' ? 12 : 10),
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="products"
        options={{
          title: 'Products',
          tabBarIcon: ({ color, size }) => <Ionicons name="cube" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          title: 'Services',
          tabBarIcon: ({ color, size }) => <Ionicons name="briefcase" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="blog"
        options={{
          title: 'Blog',
          tabBarIcon: ({ color, size }) => <Ionicons name="newspaper" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          title: 'Order',
          tabBarBadge: orderBadge,
          tabBarIcon: ({ color, size }) => <Ionicons name="receipt" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
