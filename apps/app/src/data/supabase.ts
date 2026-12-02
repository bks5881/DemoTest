import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

import type { Database } from './database.types';
import { storage } from './storage';

// Expo inlines EXPO_PUBLIC_ variables at build time, so they must be read directly.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !publishableKey) {
  throw new Error(
    'Supabase is not configured. Copy .env.example to apps/app/.env.local and restart the app.',
  );
}

export const supabase = createClient<Database>(url, publishableKey, {
  auth: {
    storage,
    persistSession: true,
    autoRefreshToken: true,
    // Only the web build receives sign-in redirects in the URL.
    detectSessionInUrl: Platform.OS === 'web',
  },
});
