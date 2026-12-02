import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from './theme';

type Props = {
  title?: string;
  /** Scroll the content when it is taller than the screen. Off for screens with their own list. */
  scroll?: boolean;
  children: ReactNode;
};

/** The frame of every screen: safe area, background, padding and an optional title. */
export function Screen({ title, scroll = false, children }: Props) {
  const theme = useTheme();
  const body = (
    <View style={[styles.body, { padding: theme.spacing.md, gap: theme.spacing.md }]}>
      {title ? (
        <Text
          accessibilityRole="header"
          style={[theme.typography.title, { color: theme.colors.text }]}
        >
          {title}
        </Text>
      ) : null}
      {children}
    </View>
  );
  return (
    <SafeAreaView
      edges={['bottom', 'left', 'right']}
      style={[styles.root, { backgroundColor: theme.colors.background }]}
    >
      {scroll ? <ScrollView contentContainerStyle={styles.grow}>{body}</ScrollView> : body}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  grow: { flexGrow: 1 },
});
