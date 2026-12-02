/**
 * Money is always an integer count of minor units (cents, yen, fils) plus an
 * ISO 4217 currency code. Never a float.
 */

/** Number of minor-unit digits for a currency, e.g. 2 for EUR, 0 for JPY, 3 for KWD. */
export function currencyDecimals(currency: string): number {
  if (!/^[A-Z]{3}$/.test(currency)) {
    throw new RangeError(`Not an ISO 4217 currency code: ${currency}`);
  }
  return new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions()
    .maximumFractionDigits!;
}

/** Format an amount in minor units for display, e.g. 1250 EUR -> "€12.50". */
export function formatMoney(amountMinor: number, currency: string, locale: string): string {
  if (!Number.isSafeInteger(amountMinor)) {
    throw new RangeError(`Money must be a safe integer of minor units, got ${amountMinor}`);
  }
  const decimals = currencyDecimals(currency);
  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  // Intl accepts exact decimal strings (ES2023); TypeScript's types only list number and bigint.
  return formatter.format(toDecimalString(amountMinor, decimals) as unknown as number);
}

/** Exact decimal string for minor units, avoiding floating-point division. */
function toDecimalString(amountMinor: number, decimals: number): string {
  const sign = amountMinor < 0 ? '-' : '';
  const digits = String(Math.abs(amountMinor)).padStart(decimals + 1, '0');
  if (decimals === 0) return sign + digits;
  return `${sign}${digits.slice(0, -decimals)}.${digits.slice(-decimals)}`;
}
