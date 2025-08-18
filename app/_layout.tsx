import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { ThemeProvider } from "./../contexts/ThemeContext";
import { CartProvider } from "@/contexts/CartContext";
import { View, ActivityIndicator } from "react-native";

// Prevent Expo splash from auto hiding too early
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
      setLoading(false);
    }, 500); // hide Expo splash quickly (we use our own splash)
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-black">
        <ActivityIndicator size="large" color="#7c3aed" />
      </View>
    );
  }

  return (
    <ThemeProvider>
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" options={{ presentation: "modal" }} />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="splash" />
          <Stack.Screen name="onboarding" />
        </Stack>
      </CartProvider>
    </ThemeProvider>
  );
}
