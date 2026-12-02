import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from './theme';

type Props = {
  title: string;
  subtitle?: string;
  /** Shown at the trailing edge, e.g. an amount. */
  trailing?: ReactNode;
  onPress?: () => void;
};

export function ListItem({ title, subtitle, trailing, onPress }: Props) {
  const theme = useTheme();
  const content = (
    <>
      <View style={styles.text}>
        <Text numberOfLines={1} style={[theme.typography.body, { color: theme.colors.text }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text
            numberOfLines={1}
            style={[theme.typography.caption, { color: theme.colors.textMuted }]}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing}
    </>
  );
  const style = [
    styles.row,
    {
      paddingVertical: theme.spacing.sm,
      gap: theme.spacing.md,
      borderBottomColor: theme.colors.border,
    },
  ];
  if (!onPress) return <View style={style}>{content}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [style, pressed && { opacity: 0.7 }]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  text: { flex: 1, gap: 2 },
});
