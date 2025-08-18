import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import Swiper from "react-native-swiper";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Onboarding() {
  const router = useRouter();

  const handleContinue = async () => {
    await AsyncStorage.setItem("seenOnboarding", "true"); // Save flag
    router.replace("/(tabs)/index"); // Move to main app
  };

  return (
    <Swiper loop={false} showsPagination={true} dotColor="#ccc" activeDotColor="#7c3aed">
      {/* Slide 1 */}
      <View className="flex-1 items-center justify-center bg-white dark:bg-black px-6">
        <Image source={require("../assets/images/Shop1.jpg")} className="w-56 h-56" resizeMode="contain" />
        <Text className="text-2xl font-bold mt-6 text-purple-600 dark:text-yellow-400">
          Welcome to Dale Shop
        </Text>
        <Text className="text-center text-gray-600 dark:text-gray-300 mt-2">
          Shop the best wears at your fingertips.
        </Text>
      </View>

      {/* Slide 2 */}
      <View className="flex-1 items-center justify-center bg-white dark:bg-black px-6">
        <Image source={require("../assets/images/Shop2.jpg")} className="w-56 h-56" resizeMode="contain" />
        <Text className="text-2xl font-bold mt-6 text-purple-600 dark:text-yellow-400">
          Easy Payments
        </Text>
        <Text className="text-center text-gray-600 dark:text-gray-300 mt-2">
          Pay securely using debit card or transfer.
        </Text>
      </View>

      {/* Slide 3 */}
      <View className="flex-1 items-center justify-center bg-white dark:bg-black px-6">
        <Image source={require("../assets/images/Shop3.jpg")} className="w-56 h-56" resizeMode="contain" />
        <Text className="text-2xl font-bold mt-6 text-purple-600 dark:text-yellow-400">
          Let’s Get Started
        </Text>
        <TouchableOpacity
          className="bg-purple-600 px-6 py-3 rounded-xl mt-6"
          onPress={handleContinue}
        >
          <Text className="text-white font-bold">Continue</Text>
        </TouchableOpacity>
      </View>
    </Swiper>
  );
}
