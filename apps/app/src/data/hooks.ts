import type { Session } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { ensureSession } from './session';
import { supabase } from './supabase';

export const queryKeys = {
  session: ['session'] as const,
  profile: (userId: string) => ['profile', userId] as const,
};

/** The signed-in user's session. Signs in as a guest on first launch. */
export function useSession() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        queryClient.setQueryData<Session>(queryKeys.session, session);
      } else if (event === 'SIGNED_OUT') {
        // Signing out drops back to a fresh guest.
        void queryClient.invalidateQueries({ queryKey: queryKeys.session });
      }
      // A null INITIAL_SESSION is ignored: the query itself signs in as a guest.
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient]);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    // On phones, refresh tokens only while the app is in the foreground.
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') supabase.auth.startAutoRefresh();
      else supabase.auth.stopAutoRefresh();
    });
    return () => sub.remove();
  }, []);

  return useQuery({
    queryKey: queryKeys.session,
    queryFn: ensureSession,
    // The session is kept by the auth client, not the query cache.
    staleTime: Infinity,
    meta: { persist: false },
  });
}

export function useMyProfile(userId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.profile(userId ?? ''),
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, display_name, has_lifetime')
        .eq('id', userId!)
        .single();
      if (error) throw error;
      return data;
    },
  });
}
