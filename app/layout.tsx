import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Liy sa a obligatwa pou l bay katab tabs la pèmisyon pou l louvri paj yo */}
      <Stack.Screen name="tabs" />
    </Stack>
  );
}