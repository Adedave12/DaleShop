import React from "react";
import { View, Text, Image, TouchableOpacity, Dimensions, StyleSheet } from "react-native";
import Swiper from "react-native-swiper";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    id: 1,
    title: "Welcome to Dale Shop",
    description: "Discover the best wears at affordable prices.",
    image: require("../assets/images/Shop1.jpg"),
  },
  {
    id: 2,
    title: "Seamless Shopping",
    description: "Add to cart and checkout with ease.",
    image: require("../assets/images/Shop2.jpg"),
  },
  {
    id: 3,
    title: "Track Your Orders",
    description: "Stay updated on all your purchases.",
    image: require("../assets/images/Shop3.jpg"),
  },
];

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <Swiper loop={false} showsPagination activeDotColor="#6C63FF">
      {slides.map((slide) => (
        <View key={slide.id} style={styles.slide}>
          <Image source={slide.image} style={styles.image} resizeMode="cover" />
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.text}>{slide.description}</Text>

          {slide.id === slides.length && (
            <TouchableOpacity
              style={styles.button}
              onPress={() => router.replace("/app/(tabs)/index.tsx")}
            >
              <Text style={styles.buttonText}>Get Started</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </Swiper>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: width,
    height: height * 0.6,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginVertical: 10,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#6C63FF",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
