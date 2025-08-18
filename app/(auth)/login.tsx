import { Ionicons } from "@expo/vector-icons";
import { useSignIn, useOAuth } from "@clerk/clerk-expo";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import FormInput from "../../components/ui/FormInput";
import { LoginFormData, loginSchema } from "../../types/schema";

export default function LoginScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const { startOAuthFlow: startGoogleOAuth } = useOAuth({ strategy: "oauth_google" });
  const { startOAuthFlow: startAppleOAuth } = useOAuth({ strategy: "oauth_apple" });
  
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      const { createdSessionId, setActive } = await startGoogleOAuth();
      
      if (createdSessionId) {
        setActive!({ session: createdSessionId });
        router.replace("/(tabs)");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.errors?.[0]?.message || "Google sign-in failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    try {
      setIsLoading(true);
      const { createdSessionId, setActive } = await startAppleOAuth();
      
      if (createdSessionId) {
        setActive!({ session: createdSessionId });
        router.replace("/(tabs)");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.errors?.[0]?.message || "Apple sign-in failed");
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: LoginFormData) => {
    if (!isLoaded) return;

    setIsLoading(true);

    try {
      const completeSignIn = await signIn.create({
        identifier: data.email,
        password: data.password,
      });

      if (completeSignIn.status === "complete") {
        await setActive({ session: completeSignIn.createdSessionId });
        reset();
        router.replace("/(tabs)");
      } else {
        // Handle additional verification steps if needed
        Alert.alert("Error", "Sign-in incomplete. Please try again.");
      }
    } catch (err: any) {
      Alert.alert(
        "Error",
        err?.errors?.[0]?.message || "Invalid email or password"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <StatusBar style="dark" />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="pt-15 px-6 pb-8">
          <Pressable 
            className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mb-6" 
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </Pressable>

          <View className="mb-4">
            <Text className="text-3xl font-bold text-gray-900 mb-2">Welcome Back!</Text>
            <Text className="text-base text-gray-500 leading-6">Sign in to continue shopping</Text>
          </View>

          {/* Demo credentials info */}
          <View className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-500">
            <Text className="text-sm text-blue-800 font-semibold mb-2">🧪 Demo Account:</Text>
            <Text className="text-xs text-blue-800 font-mono mb-0.5">
              demo@daleshop.com / demo123
            </Text>
          </View>
        </View>

        {/* Form */}
        <View className="px-6">
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormInput
                label="Email Address"
                placeholder="Enter your email"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.email?.message}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                leftIcon="mail-outline"
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormInput
                label="Password"
                placeholder="Enter your password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.password?.message}
                isPassword
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
                autoCapitalize="none"
                leftIcon="lock-closed-outline"
              />
            )}
          />

          {/* Forgot Password */}
          <Pressable
            className="self-end mb-6"
            onPress={() =>
              Alert.alert("Info", "Forgot password feature coming soon!")
            }
          >
            <Text className="text-sm text-blue-500 font-semibold">Forgot Password?</Text>
          </Pressable>

          {/* Login Button */}
          <Pressable
            className={`flex-row justify-center items-center py-4 rounded-xl mb-2 ${
              (!isValid || isLoading) 
                ? "bg-gray-400" 
                : "bg-blue-500 shadow-lg"
            }`}
            style={(!isValid || isLoading) ? {} : {
              shadowColor: '#3B82F6',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid || isLoading}
          >
            {isLoading && (
              <Ionicons
                name="refresh"
                size={20}
                color="#FFFFFF"
                style={{ marginRight: 8 }}
              />
            )}
            <Text className="text-white text-lg font-semibold">
              {isLoading ? "Signing In..." : "Sign In"}
            </Text>
          </Pressable>

          {/* Social Login Section */}
          <View className="my-6">
            {/* Divider */}
            <View className="flex-row items-center mb-6">
              <View className="flex-1 h-px bg-gray-200" />
              <Text className="mx-4 text-sm text-gray-400 font-medium">Or continue with</Text>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            {/* Social Buttons */}
            <View className="flex-row gap-3">
              <Pressable
                className="flex-1 flex-row items-center justify-center py-3 px-4 border border-gray-200 rounded-xl bg-white gap-2"
                onPress={handleGoogleSignIn}
                disabled={isLoading}
              >
                <Ionicons name="logo-google" size={20} color="#4285F4" />
                <Text className="text-base font-semibold text-gray-700">Google</Text>
              </Pressable>

              <Pressable
                className="flex-1 flex-row items-center justify-center py-3 px-4 border border-gray-200 rounded-xl bg-white gap-2"
                onPress={handleAppleSignIn}
                disabled={isLoading}
              >
                <Ionicons name="logo-apple" size={20} color="#000000" />
                <Text className="text-base font-semibold text-gray-700">Apple</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sign Up Link */}
      <View className="px-6 py-6 border-t border-gray-100">
        <View className="flex-row justify-center items-center">
          <Text className="text-base text-gray-500">Don&apos;t have an account? </Text>
          <Pressable onPress={() => router.push("/(auth)/register")}>
            <Text className="text-base text-blue-500 font-semibold">Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}