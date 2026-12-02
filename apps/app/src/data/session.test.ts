import { ensureSession } from './session';
import { supabase } from './supabase';

jest.mock('./supabase', () => ({
  supabase: { auth: { getSession: jest.fn(), signInAnonymously: jest.fn() } },
}));

const auth = supabase.auth as unknown as {
  getSession: jest.Mock;
  signInAnonymously: jest.Mock;
};

const session = { access_token: 't', user: { id: 'u1' } };

beforeEach(() => jest.resetAllMocks());

it('returns the existing session without creating a guest', async () => {
  auth.getSession.mockResolvedValue({ data: { session }, error: null });
  await expect(ensureSession()).resolves.toBe(session);
  expect(auth.signInAnonymously).not.toHaveBeenCalled();
});

it('signs in as a guest when there is no session', async () => {
  auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
  auth.signInAnonymously.mockResolvedValue({ data: { session }, error: null });
  await expect(ensureSession()).resolves.toBe(session);
});

it('creates only one guest when called several times at once', async () => {
  auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
  auth.signInAnonymously.mockResolvedValue({ data: { session }, error: null });
  await Promise.all([ensureSession(), ensureSession(), ensureSession()]);
  expect(auth.signInAnonymously).toHaveBeenCalledTimes(1);
});

it('fails when guest sign-in fails, and tries again on the next call', async () => {
  auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
  auth.signInAnonymously.mockResolvedValueOnce({
    data: { session: null },
    error: new Error('offline'),
  });
  await expect(ensureSession()).rejects.toThrow('offline');

  auth.signInAnonymously.mockResolvedValueOnce({ data: { session }, error: null });
  await expect(ensureSession()).resolves.toBe(session);
});
