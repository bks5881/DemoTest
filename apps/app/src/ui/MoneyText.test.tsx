import { render, screen } from '@testing-library/react-native';

import { MoneyText } from './MoneyText';
import { getTheme } from './theme';

const colors = getTheme('light').colors;

describe('MoneyText', () => {
  it('formats minor units in the given currency and locale', async () => {
    await render(<MoneyText amountMinor={1250} currency="EUR" locale="en-IE" />);
    expect(screen.getByText('€12.50')).toBeOnTheScreen();
  });

  it('uses the normal text colour when not signed', async () => {
    await render(<MoneyText amountMinor={-500} currency="USD" locale="en-US" />);
    expect(screen.getByText('-$5.00')).toHaveStyle({ color: colors.text });
  });

  it('colours positive and negative amounts when signed', async () => {
    await render(<MoneyText amountMinor={500} currency="USD" locale="en-US" signed />);
    expect(screen.getByText('$5.00')).toHaveStyle({ color: colors.positive });
    await render(<MoneyText amountMinor={-500} currency="USD" locale="en-US" signed />);
    expect(screen.getByText('-$5.00')).toHaveStyle({ color: colors.negative });
  });

  it('keeps zero neutral when signed', async () => {
    await render(<MoneyText amountMinor={0} currency="USD" locale="en-US" signed />);
    expect(screen.getByText('$0.00')).toHaveStyle({ color: colors.text });
  });
});
