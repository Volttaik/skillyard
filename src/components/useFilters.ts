'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

/** Reads and writes filter values in the URL, like `?q=react&category=web-development`. */
export function useFilters<K extends string>(keys: readonly K[]) {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const values = Object.fromEntries(keys.map(k => [k, params.get(k) ?? undefined])) as Record<K, string | undefined>;
  const set = (patch: Partial<Record<K, string | undefined>>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch) as [string, string | undefined][]) {
      if (v) next.set(k, v); else next.delete(k);
    }
    const qs = next.toString();
    router.replace(qs ? `${path}?${qs}` : path, { scroll: false });
  };
  const clear = () => router.replace(path, { scroll: false });
  return { values, set, clear };
}
