/**
 * Dynamic segment params from expo-router are typed as `string` but can be
 * `string | string[]` at runtime. Always normalize to a single string.
 */
export function asSingleParam(p: string | string[] | undefined): string | undefined {
  if (p == null) return undefined;
  return Array.isArray(p) ? p[0] : p;
}
