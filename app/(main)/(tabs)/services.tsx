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
import { SERVICES } from '@/data/catalog';

export default function ServicesScreen() {
  const { addLine } = useOrder();
  const { resolvedScheme } = usePreferences();
  const isDark = resolvedScheme === 'dark';

  return (
    <ScreenScroll>
      <TopBar title="Services" subtitle="Advisory and trade programmes" />
      <CatalogListIntro variant="service" isDark={isDark} count={SERVICES.length} />
      {SERVICES.map((p, i) => (
        <CatalogLineCard
          key={p.id}
          item={p}
          index={i}
          kind="service"
          isDark={isDark}
          cta={Brand.gold}
          delay={45 * i}
          onOpen={() => {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            router.push(`/(main)/service/${p.id}` as Href);
          }}
          onQuickAdd={() => {
            addLine({ kind: 'service', name: p.name, quantity: '1', unit: 'ea', detail: p.id });
          }}
        />
      ))}
    </ScreenScroll>
  );
}
