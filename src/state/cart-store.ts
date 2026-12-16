import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { addProduct, decrement, increment, sanitizeCart } from '@/domain/cart';
import type { CartLines } from '@/domain/types';
import { createPersistStorage } from '@/state/persist-storage';

type CartStore = {
  lines: CartLines;
  hasHydrated: boolean;
  add: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
};

function readPersistedLines(value: unknown): CartLines {
  if (!value || typeof value !== 'object') {
    return {};
  }

  return sanitizeCart((value as { lines?: unknown }).lines);
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      lines: {},
      hasHydrated: false,
      add: (productId) =>
        set((state) => ({ lines: addProduct(state.lines, productId) })),
      increment: (productId) =>
        set((state) => ({ lines: increment(state.lines, productId) })),
      decrement: (productId) =>
        set((state) => ({ lines: decrement(state.lines, productId) })),
    }),
    {
      name: 'autofixer-cart',
      storage: createPersistStorage(),
      partialize: (state) => ({ lines: state.lines }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        lines: readPersistedLines(persistedState),
        // Set here, not with setState: persist writes storage on setState and would replace a failed read with the empty initial state.
        hasHydrated: true,
      }),
    },
  ),
);
