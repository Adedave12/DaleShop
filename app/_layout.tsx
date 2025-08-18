import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ClerkProvider } from '@clerk/clerk-expo';
import { ThemeProvider } from "./../contexts/ThemeContext";
import { CartProvider } from "@/contexts/CartContext";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [initialRoute, setInitialRoute] = useState("splash");

  useEffect(() => {
    const prepareApp = async () => {
      try {
        // Check if user has seen onboarding
        const hasSeenOnboarding = await AsyncStorage.getItem("@hasSeenOnboarding");

        if (hasSeenOnboarding) {
          setInitialRoute("(tabs)"); // Go to main app if already onboarded
        } else {
          setInitialRoute("onboarding"); // Show onboarding first
        }
      } catch (e) {
        console.warn("Error checking onboarding flag:", e);
        setInitialRoute("onboarding");
      } finally {
        setIsAppReady(true);
        SplashScreen.hideAsync();
      }
    };

    prepareApp();
  }, []);

  if (!isAppReady) return null; // Prevent flashing while loading

  return (
    <ClerkProvider publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
      <ThemeProvider>
        <CartProvider>
          <Stack screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
            <Stack.Screen name="splash" />
            <Stack.Screen name="onboarding" />
            <Stack.Screen name="(auth)" options={{ presentation: "modal" }} />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </CartProvider>
      </ThemeProvider>
    </ClerkProvider>
  );
}