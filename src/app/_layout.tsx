import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { COLORS } from '@/constants/theme';

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.background },
          headerTintColor: COLORS.text,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: COLORS.background },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="quiz/[categoryId]" options={{ title: 'Quiz' }} />
      </Stack>
    </>
  );
}