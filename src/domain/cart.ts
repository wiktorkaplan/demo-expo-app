import type { CartLines } from './types';

export type CartHaptic = 'add' | 'increase' | 'decrease' | 'remove' | 'none';

export function addProduct(lines: CartLines, productId: string): CartLines {
  if (lines[productId] !== undefined) {
    return lines;
  }

  return { ...lines, [productId]: 1 };
}

export function increment(lines: CartLines, productId: string): CartLines {
  if (lines[productId] === undefined) {
    return addProduct(lines, productId);
  }

  return { ...lines, [productId]: lines[productId] + 1 };
}

export function decrement(lines: CartLines, productId: string): CartLines {
  const quantity = lines[productId];
  if (quantity === undefined) {
    return lines;
  }

  if (quantity <= 1) {
    const next = { ...lines };
    delete next[productId];
    return next;
  }

  return { ...lines, [productId]: quantity - 1 };
}

export function badgeCount(lines: CartLines): number {
  return Object.keys(lines).length;
}

export function hapticForIncrement(
  lines: CartLines,
  productId: string,
): CartHaptic {
  return lines[productId] === undefined ? 'add' : 'increase';
}

export function hapticForDecrement(
  lines: CartLines,
  productId: string,
): CartHaptic {
  const quantity = lines[productId];
  if (quantity === undefined) {
    return 'none';
  }

  if (quantity === 1) {
    return 'remove';
  }

  return 'decrease';
}

export function sanitizeCart(value: unknown): CartLines {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  const lines: CartLines = {};
  for (const [productId, quantity] of Object.entries(value)) {
    if (
      typeof quantity === 'number' &&
      Number.isInteger(quantity) &&
      quantity >= 1
    ) {
      lines[productId] = quantity;
    }
  }

  return lines;
}
