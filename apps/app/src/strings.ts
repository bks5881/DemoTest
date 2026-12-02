/**
 * All user-facing text. Screens import from here instead of writing text inline,
 * so wording can be reviewed in one place and translated later.
 */
export const strings = {
  appName: 'Trailtab',
  session: {
    loading: 'Getting things ready…',
    errorTitle: 'Could not connect',
    errorMessage: 'Check your connection and try again.',
    retry: 'Try again',
  },
  trips: {
    title: 'Your trips',
    emptyTitle: 'No trips yet',
    emptyMessage: 'Create a trip, share the link, and start logging what you spend together.',
    openSampleTrip: 'Open a sample trip',
  },
  trip: {
    tabs: {
      expenses: 'Expenses',
      balances: 'Balances',
      members: 'Members',
    },
    placeholder: {
      expenses: 'Expenses will appear here.',
      balances: 'Who owes whom will appear here.',
      members: 'The people on this trip will appear here.',
    },
  },
} as const;
