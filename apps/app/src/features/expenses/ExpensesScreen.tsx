import { strings } from '@/strings';
import { EmptyState, Screen } from '@/ui';

/** Placeholder until the expenses ticket replaces it. */
export function ExpensesScreen() {
  return (
    <Screen>
      <EmptyState title={strings.trip.tabs.expenses} message={strings.trip.placeholder.expenses} />
    </Screen>
  );
}
