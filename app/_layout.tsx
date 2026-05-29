import { Stack } from 'expo-router';

export default function Tabs_Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="profil" />
      <Stack.Screen name="setting" />
    </Stack>
  );
}