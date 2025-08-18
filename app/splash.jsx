import { useEffect } from "react";
import { View, Text, Image } from "react-native";
import { useRouter } from "expo-router";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("onboarding"); // it will be skipped if flag is set
    }, 2000); // show logo for 2s

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-black">
      <Image
        source={require("../assets/images/logo.jpg")} // your logo path
        style={{ width: 120, height: 120 }}
        resizeMode="contain"
      />
      <Text className="mt-4 text-lg font-bold dark:text-white">MyApp</Text>
    </View>
  );
}
