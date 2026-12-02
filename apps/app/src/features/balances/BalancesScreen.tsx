import { strings } from '@/strings';
import { EmptyState, Screen } from '@/ui';

/** Placeholder until the balances ticket replaces it. */
export function BalancesScreen() {
  return (
    <Screen>
      <EmptyState title={strings.trip.tabs.balances} message={strings.trip.placeholder.balances} />
    </Screen>
  );
}
