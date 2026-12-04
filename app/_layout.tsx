import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="study/[lessonId]" options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="add/notes" options={{ presentation: 'modal' }} />
        <Stack.Screen name="add/subject" options={{ presentation: 'modal' }} />
        <Stack.Screen name="add/chapter" options={{ presentation: 'modal' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
