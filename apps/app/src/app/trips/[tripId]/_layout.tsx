import { Tabs } from 'expo-router';

import { strings } from '@/strings';

export default function TripLayout() {
  return (
    <Tabs screenOptions={{ tabBarIconStyle: { display: 'none' } }}>
      <Tabs.Screen name="index" options={{ title: strings.trip.tabs.expenses }} />
      <Tabs.Screen name="balances" options={{ title: strings.trip.tabs.balances }} />
      <Tabs.Screen name="members" options={{ title: strings.trip.tabs.members }} />
    </Tabs>
  );
}
