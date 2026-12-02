import { useId } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { useTheme } from './theme';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string | undefined;
  placeholder?: string;
  keyboardType?: TextInputProps['keyboardType'];
  autoFocus?: boolean;
};

export function TextField({
  label,
  value,
  onChangeText,
  error,
  placeholder,
  keyboardType,
  autoFocus,
}: Props) {
  const theme = useTheme();
  const id = useId();
  return (
    <View style={{ gap: theme.spacing.xs }}>
      <Text nativeID={id} style={[theme.typography.label, { color: theme.colors.text }]}>
        {label}
      </Text>
      <TextInput
        accessibilityLabel={label}
        aria-labelledby={id}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMuted}
        keyboardType={keyboardType}
        autoFocus={autoFocus}
        style={[
          theme.typography.body,
          styles.input,
          {
            color: theme.colors.text,
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.danger : theme.colors.border,
            borderRadius: theme.radius.sm,
            paddingHorizontal: theme.spacing.md,
          },
        ]}
      />
      {error ? (
        <Text
          accessibilityRole="alert"
          style={[theme.typography.caption, { color: theme.colors.danger }]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: { minHeight: 48, borderWidth: 1 },
});
