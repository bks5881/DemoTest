import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { useMyProfile, useSession } from '@/data';
import { strings } from '@/strings';

import { SessionGate } from './SessionGate';

jest.mock('@/data', () => ({ useSession: jest.fn(), useMyProfile: jest.fn() }));

const mockSession = useSession as jest.Mock;
const mockProfile = useMyProfile as jest.Mock;

const idle = { isError: false, data: undefined, refetch: jest.fn() };

const renderGate = () =>
  render(
    <SessionGate>
      <Text>App content</Text>
    </SessionGate>,
  );

beforeEach(() => jest.resetAllMocks());

it('shows a loading message until the profile has loaded', async () => {
  mockSession.mockReturnValue({ ...idle, data: { user: { id: 'u1' } } });
  mockProfile.mockReturnValue(idle);
  await renderGate();
  expect(screen.getByText(strings.session.loading)).toBeOnTheScreen();
  expect(screen.queryByText('App content')).toBeNull();
});

it('shows the app once the profile has loaded', async () => {
  mockSession.mockReturnValue({ ...idle, data: { user: { id: 'u1' } } });
  mockProfile.mockReturnValue({ ...idle, data: { id: 'u1' } });
  await renderGate();
  expect(screen.getByText('App content')).toBeOnTheScreen();
});

it('shows an error with a retry when signing in fails', async () => {
  const refetch = jest.fn();
  mockSession.mockReturnValue({ ...idle, isError: true, refetch });
  mockProfile.mockReturnValue(idle);
  await renderGate();
  expect(screen.getByText(strings.session.errorTitle)).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: strings.session.retry }));
  expect(refetch).toHaveBeenCalledTimes(1);
});

it('retries the profile when only the profile failed', async () => {
  const sessionRefetch = jest.fn();
  const profileRefetch = jest.fn();
  mockSession.mockReturnValue({ ...idle, data: { user: { id: 'u1' } }, refetch: sessionRefetch });
  mockProfile.mockReturnValue({ ...idle, isError: true, refetch: profileRefetch });
  await renderGate();
  await fireEvent.press(screen.getByRole('button', { name: strings.session.retry }));
  expect(profileRefetch).toHaveBeenCalledTimes(1);
  expect(sessionRefetch).not.toHaveBeenCalled();
});
