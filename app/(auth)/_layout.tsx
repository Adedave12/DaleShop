// import { ClerkProvider } from '@clerk/clerk-expo';
import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    // <ClerkProvider publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    // </ClerkProvider>
  );
}