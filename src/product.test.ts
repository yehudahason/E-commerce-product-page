import { describe, expect, it } from 'vitest';
import { clampQuantity, formatPrice, maxQuantity, nextImage, product } from './product';

describe('product model', () => {
  it('uses integer cents and formats US currency', () => {
    expect(formatPrice(product.priceCents * 3)).toBe('$375.00');
    expect(formatPrice(product.originalPriceCents)).toBe('$250.00');
  });
  it('keeps quantity in the supported whole-number range', () => {
    expect(clampQuantity(-1)).toBe(0);
    expect(clampQuantity(3.5)).toBe(3);
    expect(clampQuantity(maxQuantity + 1)).toBe(maxQuantity);
  });
  it('wraps around the gallery in both directions', () => {
    expect(nextImage(0, -1)).toBe(3);
    expect(nextImage(3, 1)).toBe(0);
    expect(nextImage(1, 1)).toBe(2);
  });
});
