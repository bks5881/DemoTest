import { fireEvent, render, screen } from '@testing-library/react-native';

import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('shows the title and message', async () => {
    await render(<EmptyState title="No trips yet" message="Create one to start." />);
    expect(screen.getByText('No trips yet')).toBeOnTheScreen();
    expect(screen.getByText('Create one to start.')).toBeOnTheScreen();
  });

  it('runs the action', async () => {
    const onPress = jest.fn();
    await render(<EmptyState title="No trips yet" action={{ label: 'Create trip', onPress }} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Create trip' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('has no button without an action', async () => {
    await render(<EmptyState title="No trips yet" />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
