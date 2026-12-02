/**
 * Feature flags. Unfinished features merge behind a flag that is off, so main
 * always works. Remove a flag once its feature has shipped.
 */
export const flags = {
  /** Shows shortcuts that help while building, such as opening a sample trip. */
  devShortcuts: __DEV__,
} as const;
