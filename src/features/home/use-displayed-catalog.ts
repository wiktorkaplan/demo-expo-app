import { useEffect, useState } from 'react';
import { getCatalog, resolveCatalogId } from '@/domain/catalog';
import type { DisplayedCatalog } from '@/domain/types';
import { useGarageStore } from '@/state/garage-store';
import * as tokens from '@/theme/tokens';

export function useDisplayedCatalog(): DisplayedCatalog {
  const hasHydrated = useGarageStore((state) => state.hasHydrated);
  const selection = useGarageStore((state) => state.selection);
  const cars = useGarageStore((state) => state.cars);
  const catalogId = resolveCatalogId(selection, cars);
  const [displayedId, setDisplayedId] = useState<string | null>(null);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayedId(catalogId);
    }, tokens.motion.catalogDelayMs);

    // An older selection must not reach the screen after the user picks another car.
    return () => {
      clearTimeout(timeout);
    };
  }, [hasHydrated, catalogId]);

  if (!hasHydrated || catalogId !== displayedId) {
    return { status: 'loading' };
  }

  return { status: 'ready', catalog: getCatalog(catalogId) };
}
