import { Href, router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React from 'react';

import { CatalogLineCard } from '@/components/p3/CatalogLineCard';
import { CatalogListIntro } from '@/components/p3/CatalogListIntro';
import { ScreenScroll } from '@/components/p3/ScreenScroll';
import { TopBar } from '@/components/p3/TopBar';
import { Brand } from '@/constants/theme';
import { useOrder } from '@/contexts/OrderContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { PRODUCTS } from '@/data/catalog';

export default function ProductsScreen() {
  const { addLine } = useOrder();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';

  return (
    <ScreenScroll>
      <TopBar title="Products" subtitle="Wholesale lines — add to your request sheet" />
      <CatalogListIntro variant="product" isDark={isDark} count={PRODUCTS.length} />
      {PRODUCTS.map((p, i) => (
        <CatalogLineCard
          key={p.id}
          item={p}
          index={i}
          kind="product"
          isDark={isDark}
          cta={Brand.copper}
          delay={45 * i}
          onOpen={() => {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push(`/(main)/product/${p.id}` as Href);
          }}
          onQuickAdd={() => {
            addLine({ kind: 'product', name: p.name, quantity: '1', unit: 'ea', detail: p.id });
          }}
        />
      ))}
    </ScreenScroll>
  );
}
