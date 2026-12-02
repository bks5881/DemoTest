import { StyleSheet, Text, View } from 'react-native';

import { Button } from './Button';
import { useTheme } from './theme';

type Props = {
  title: string;
  message?: string;
  action?: { label: string; onPress: () => void };
};

export function EmptyState({ title, message, action }: Props) {
  const theme = useTheme();
  return (
    <View style={[styles.root, { gap: theme.spacing.sm, padding: theme.spacing.lg }]}>
      <Text style={[theme.typography.heading, styles.center, { color: theme.colors.text }]}>
        {title}
      </Text>
      {message ? (
        <Text style={[theme.typography.body, styles.center, { color: theme.colors.textMuted }]}>
          {message}
        </Text>
      ) : null}
      {action ? (
        <View style={{ marginTop: theme.spacing.md }}>
          <Button label={action.label} onPress={action.onPress} variant="secondary" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
});
