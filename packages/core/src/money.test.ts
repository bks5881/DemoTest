import { describe, expect, it } from 'vitest';

import { currencyDecimals, formatMoney } from './money';

describe('currencyDecimals', () => {
  it.each([
    ['EUR', 2],
    ['JPY', 0],
    ['KWD', 3],
  ])('%s has %i decimals', (currency, decimals) => {
    expect(currencyDecimals(currency)).toBe(decimals);
  });

  it('rejects an unknown currency code', () => {
    expect(() => currencyDecimals('XXXX')).toThrow(RangeError);
  });
});

/** Intl uses non-breaking spaces; compare with plain spaces for readability. */
const format = (...args: Parameters<typeof formatMoney>) =>
  formatMoney(...args).replace(/\s/g, ' ');

describe('formatMoney', () => {
  it('formats minor units with two decimals', () => {
    expect(format(1250, 'EUR', 'en-IE')).toBe('€12.50');
  });

  it('formats currencies without decimals', () => {
    expect(format(1250, 'JPY', 'en-US')).toBe('¥1,250');
  });

  it('formats currencies with three decimals', () => {
    expect(format(1250, 'KWD', 'en-US')).toBe('KWD 1.250');
  });

  it('formats negative amounts', () => {
    expect(format(-500, 'USD', 'en-US')).toBe('-$5.00');
  });

  it('follows the locale', () => {
    expect(format(123456, 'EUR', 'de-DE')).toBe('1.234,56 €');
  });

  it('keeps large amounts exact', () => {
    expect(format(123456789012, 'USD', 'en-US')).toBe('$1,234,567,890.12');
  });

  it.each([1.5, Number.NaN, Number.MAX_SAFE_INTEGER + 2])('rejects %s minor units', (amount) => {
    expect(() => formatMoney(amount, 'EUR', 'en')).toThrow(RangeError);
  });
});
