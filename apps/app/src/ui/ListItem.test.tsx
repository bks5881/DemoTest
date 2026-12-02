import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { ListItem } from './ListItem';

describe('ListItem', () => {
  it('shows title, subtitle and trailing content', async () => {
    await render(<ListItem title="Dinner" subtitle="Paid by Ana" trailing={<Text>€40.00</Text>} />);
    expect(screen.getByText('Dinner')).toBeOnTheScreen();
    expect(screen.getByText('Paid by Ana')).toBeOnTheScreen();
    expect(screen.getByText('€40.00')).toBeOnTheScreen();
  });

  it('is a button when it has an action', async () => {
    const onPress = jest.fn();
    await render(<ListItem title="Dinner" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is not a button without an action', async () => {
    await render(<ListItem title="Dinner" />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
