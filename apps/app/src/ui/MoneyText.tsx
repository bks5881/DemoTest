import { formatMoney } from '@trailtab/core';
import { Text } from 'react-native';

import { useTheme } from './theme';

type Props = {
  amountMinor: number;
  currency: string;
  /** Colour positive amounts green and negative red, e.g. for balances. */
  signed?: boolean;
  /** Defaults to the device's locale. */
  locale?: string;
};

const deviceLocale = Intl.DateTimeFormat().resolvedOptions().locale;

export function MoneyText({ amountMinor, currency, signed = false, locale = deviceLocale }: Props) {
  const theme = useTheme();
  const color =
    !signed || amountMinor === 0
      ? theme.colors.text
      : amountMinor > 0
        ? theme.colors.positive
        : theme.colors.negative;
  return (
    <Text style={[theme.typography.body, { color, fontVariant: ['tabular-nums'] }]}>
      {formatMoney(amountMinor, currency, locale)}
    </Text>
  );
}
