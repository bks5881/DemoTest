export const APP_NAME = 'Trailtab';

/** Short label for a number of trips, e.g. on the home screen. */
export function tripCountLabel(count: number): string {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError(`Trip count must be a non-negative integer, got ${count}`);
  }
  if (count === 0) return 'No trips yet';
  return count === 1 ? '1 trip' : `${count} trips`;
}
