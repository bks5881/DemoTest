import { strings } from '@/strings';
import { EmptyState, Screen } from '@/ui';

/** Placeholder until the members ticket replaces it. */
export function MembersScreen() {
  return (
    <Screen>
      <EmptyState title={strings.trip.tabs.members} message={strings.trip.placeholder.members} />
    </Screen>
  );
}
