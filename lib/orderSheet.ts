import type { OrderLine } from '@/types/order';

/** Leading integer from quantity string (e.g. "12 ctn" → 12). Matches order tab line editing. */
export function parseLineQuantity(q: string): number {
  const m = /^\d+/.exec(String(q).trim());
  const n = m ? parseInt(m[0], 10) : 1;
  return Math.max(1, Math.min(99999, n));
}

/** Sum of quantity values across all lines (total units on the request sheet). */
export function totalLineSheetUnits(lines: OrderLine[]): number {
  return lines.reduce((sum, l) => sum + parseLineQuantity(l.quantity), 0);
}

/** True if a line for this catalogue id is already on the request sheet. */
export function isOnLineSheet(lines: OrderLine[], kind: OrderLine['kind'], catalogId: string): boolean {
  return lines.some((l) => l.kind === kind && l.detail === catalogId);
}
