import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { StatusBar } from 'expo-status-bar';

import { persistOptions, queryClient } from '@/data';
import { SessionGate } from '@/features/auth/SessionGate';

import { strings } from '@/strings';
import { useTheme } from '@/ui';

export default function RootLayout() {
  const theme = useTheme();
  const navigationTheme = theme.scheme === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider
      value={{
        ...navigationTheme,
        colors: {
          ...navigationTheme.colors,
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.background,
          text: theme.colors.text,
          border: theme.colors.border,
        },
      }}
    >
      <PersistQueryClientProvider client={queryClient} persistOptions={persistOptions}>
        <SessionGate>
          <Stack>
            <Stack.Screen name="index" options={{ title: strings.trips.title }} />
            <Stack.Screen name="trips/[tripId]" options={{ headerShown: false }} />
          </Stack>
        </SessionGate>
      </PersistQueryClientProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
