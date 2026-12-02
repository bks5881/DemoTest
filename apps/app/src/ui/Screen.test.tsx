import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Screen } from './Screen';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

describe('Screen', () => {
  it('shows a title as a header and its content', async () => {
    await render(
      <SafeAreaProvider initialMetrics={metrics}>
        <Screen title="Your trips">
          <Text>Content</Text>
        </Screen>
      </SafeAreaProvider>,
    );
    expect(screen.getByRole('header', { name: 'Your trips' })).toBeOnTheScreen();
    expect(screen.getByText('Content')).toBeOnTheScreen();
  });

  it('renders without a title', async () => {
    await render(
      <SafeAreaProvider initialMetrics={metrics}>
        <Screen scroll>
          <Text>Content</Text>
        </Screen>
      </SafeAreaProvider>,
    );
    expect(screen.queryByRole('header')).toBeNull();
    expect(screen.getByText('Content')).toBeOnTheScreen();
  });
});
