import { useEffect } from "react";
import { View, Text, Image } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const seenOnboarding = await AsyncStorage.getItem("seenOnboarding");
      if (seenOnboarding) {
        router.replace("/(tabs)/index"); // Skip onboarding if seen
      } else {
        router.replace("/onboarding"); // Show onboarding if first time
      }
    }, 2000); // splash shows for 2s

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-black">
      <Image
        source={require("../assets/images/logo.jpg")}
        className="w-32 h-32 mb-4"
        resizeMode="contain"
      />
      <Text className="text-2xl font-bold text-purple-600 dark:text-yellow-400">
        Dale Shop
      </Text>
    </View>
  );
}
