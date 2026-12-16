import {
  addProduct,
  badgeCount,
  decrement,
  hapticForDecrement,
  hapticForIncrement,
  increment,
  sanitizeCart,
} from './cart';

describe('cart quantities', () => {
  it('keeps quantity at 1 when the same product is added twice', () => {
    const once = addProduct({}, 'a');
    const twice = addProduct(once, 'a');

    expect(twice).toEqual({ a: 1 });
  });

  it('increments from 1 to 2 and decrements back, then removes the line at 1', () => {
    const increased = increment({ a: 1 }, 'a');
    const decreased = decrement(increased, 'a');
    const removed = decrement(decreased, 'a');

    expect(increased).toEqual({ a: 2 });
    expect(decreased).toEqual({ a: 1 });
    expect(removed).toEqual({});
  });

  it('counts distinct products', () => {
    expect(badgeCount({ a: 3, b: 1 })).toBe(2);
  });
});

describe('cart haptics', () => {
  it('uses add for a new line and increase for an existing one', () => {
    expect(hapticForIncrement({}, 'a')).toBe('add');
    expect(hapticForIncrement({ a: 1 }, 'a')).toBe('increase');
  });

  it('uses remove at 1, decrease above 1, and none when the line is missing', () => {
    expect(hapticForDecrement({ a: 1 }, 'a')).toBe('remove');
    expect(hapticForDecrement({ a: 2 }, 'a')).toBe('decrease');
    expect(hapticForDecrement({}, 'a')).toBe('none');
  });
});

describe('sanitizeCart', () => {
  it('keeps only integer quantities of at least 1', () => {
    expect(sanitizeCart({ a: 2, b: 0, c: -1, d: 1.5, e: '1' })).toEqual({
      a: 2,
    });
  });

  it('returns an empty cart for null', () => {
    expect(sanitizeCart(null)).toEqual({});
  });
});
