import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { defaultShouldDehydrateQuery, QueryClient } from '@tanstack/react-query';

import { storage } from './storage';

const DAY = 24 * 60 * 60 * 1000;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Keep data long enough to survive days without signal on a trip.
      gcTime: 7 * DAY,
      staleTime: 30 * 1000,
      retry: 2,
    },
  },
});

export const queryPersister = createSyncStoragePersister({
  storage,
  key: 'trailtab-query-cache',
});

export const persistOptions = {
  persister: queryPersister,
  maxAge: 7 * DAY,
  // Bump when cached data shapes change, so old caches are dropped.
  buster: '1',
  dehydrateOptions: {
    // Queries marked meta.persist = false (such as the session) stay out of storage.
    shouldDehydrateQuery: (query: Parameters<typeof defaultShouldDehydrateQuery>[0]) =>
      query.meta?.persist !== false && defaultShouldDehydrateQuery(query),
  },
};
