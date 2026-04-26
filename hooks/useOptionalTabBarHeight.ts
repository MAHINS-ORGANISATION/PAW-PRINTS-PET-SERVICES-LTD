import * as React from 'react';
import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';

/** Bottom padding for scroll content above the tab bar; 0 when not inside tabs (e.g. drawer stack screens). */
export function useOptionalTabBarHeight(): number {
  return React.useContext(BottomTabBarHeightContext) ?? 0;
}
