import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useMyProfile, useSession } from '@/data';
import { strings } from '@/strings';
import { EmptyState, useTheme } from '@/ui';

/**
 * Shows the app only once there is a session (a guest one on first launch) and the
 * user's profile has loaded from the database.
 */
export function SessionGate({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const session = useSession();
  const profile = useMyProfile(session.data?.user.id);

  if (session.isError || profile.isError) {
    return (
      <View style={[styles.fill, { backgroundColor: theme.colors.background }]}>
        <EmptyState
          title={strings.session.errorTitle}
          message={strings.session.errorMessage}
          action={{
            label: strings.session.retry,
            onPress: () => void (session.isError ? session.refetch() : profile.refetch()),
          }}
        />
      </View>
    );
  }

  if (!profile.data) {
    return (
      <View
        style={[
          styles.fill,
          styles.center,
          { backgroundColor: theme.colors.background, gap: theme.spacing.md },
        ]}
      >
        <ActivityIndicator color={theme.colors.primary} />
        <Text style={[theme.typography.body, { color: theme.colors.textMuted }]}>
          {strings.session.loading}
        </Text>
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },
});
