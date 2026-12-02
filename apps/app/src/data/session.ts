import type { Session } from '@supabase/supabase-js';

import { supabase } from './supabase';

let pending: Promise<Session> | null = null;

/**
 * Returns the current session, signing in as an anonymous guest if there is none.
 * Concurrent callers share one request, so a guest is never created twice.
 */
export function ensureSession(): Promise<Session> {
  pending ??= (async () => {
    const existing = await supabase.auth.getSession();
    if (existing.error) throw existing.error;
    if (existing.data.session) return existing.data.session;

    const created = await supabase.auth.signInAnonymously();
    if (created.error) throw created.error;
    if (!created.data.session) throw new Error('Guest sign-in returned no session');
    return created.data.session;
  })().finally(() => {
    pending = null;
  });
  return pending;
}
