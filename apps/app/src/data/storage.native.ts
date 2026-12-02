// Phones have no localStorage; expo-sqlite installs a synchronous one backed by SQLite.
import 'expo-sqlite/localStorage/install';

export const storage: Storage = globalThis.localStorage;
