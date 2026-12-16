import { formatPrice } from './price';

describe('formatPrice', () => {
  it('formats a price with a comma and the zloty suffix', () => {
    expect(formatPrice(265.47)).toBe('265,47 zł');
  });

  it('groups thousands with a regular space', () => {
    expect(formatPrice(1234.5)).toBe('1 234,50 zł');
  });
});
