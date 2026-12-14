import { getCatalog, resolveCatalogId } from '@/domain/catalog';
import type { DisplayedCatalog } from '@/domain/types';
import { useGarageStore } from '@/state/garage-store';

export function useDisplayedCatalog(): DisplayedCatalog {
  const hasHydrated = useGarageStore((state) => state.hasHydrated);
  const selection = useGarageStore((state) => state.selection);
  const cars = useGarageStore((state) => state.cars);

  if (!hasHydrated) {
    return { status: 'loading' };
  }

  return {
    status: 'ready',
    catalog: getCatalog(resolveCatalogId(selection, cars)),
  };
}
