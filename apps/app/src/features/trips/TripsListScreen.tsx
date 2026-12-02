import { useRouter } from 'expo-router';

import { flags } from '@/flags';
import { strings } from '@/strings';
import { EmptyState, Screen } from '@/ui';

/** Placeholder until T-104 lists real trips. */
export function TripsListScreen() {
  const router = useRouter();
  return (
    <Screen>
      <EmptyState
        title={strings.trips.emptyTitle}
        message={strings.trips.emptyMessage}
        {...(flags.devShortcuts && {
          action: {
            label: strings.trips.openSampleTrip,
            onPress: () => router.push('/trips/sample'),
          },
        })}
      />
    </Screen>
  );
}
