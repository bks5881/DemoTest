import { describe, expect, it } from 'vitest';

import { tripCountLabel } from './app-info';

describe('tripCountLabel', () => {
  it('says there are no trips for zero', () => {
    expect(tripCountLabel(0)).toBe('No trips yet');
  });

  it('uses the singular for one trip', () => {
    expect(tripCountLabel(1)).toBe('1 trip');
  });

  it('uses the plural for several trips', () => {
    expect(tripCountLabel(12)).toBe('12 trips');
  });

  it.each([-1, 1.5, Number.NaN])('rejects %s', (count) => {
    expect(() => tripCountLabel(count)).toThrow(RangeError);
  });
});
