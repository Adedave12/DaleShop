import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Login successful!', [
        { text: 'OK', onPress: () => router.replace('/(tabs)') }
      ]);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <StatusBar style="dark" />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="pt-16 pb-8 px-6">
          <TouchableOpacity
            className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mb-8"
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color="#374151" />
          </TouchableOpacity>
          
          <Text className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back!
          </Text>
          <Text className="text-gray-500 text-base">
            Sign in to continue shopping
          </Text>
        </View>

        {/* Form */}
        <View className="px-6 space-y-6">
          {/* Email Input */}
          <View className="space-y-2">
            <Text className="text-gray-700 font-medium">Email Address</Text>
            <View className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <TextInput
                className="text-gray-900 text-base"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          {/* Password Input */}
          <View className="space-y-2">
            <Text className="text-gray-700 font-medium">Password</Text>
            <View className="bg-gray-50 rounded-xl p-4 border border-gray-200 flex-row items-center">
              <TextInput
                className="flex-1 text-gray-900 text-base"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="ml-2"
              >
                <Ionicons
                  name={showPassword ? 'eye-off' : 'eye'}
                  size={20}
                  color="#9CA3AF"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity className="self-end">
            <Text className="text-primary-600 font-medium">
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            className={`py-4 rounded-xl items-center ${
              isLoading ? 'bg-gray-300' : 'bg-primary-600'
            } active:scale-95`}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text className="text-white text-lg font-semibold">
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center space-x-4 py-6">
            <View className="flex-1 h-px bg-gray-200" />
            <Text className="text-gray-400 font-medium">OR</Text>
            <View className="flex-1 h-px bg-gray-200" />
          </View>

          {/* Social Login Buttons */}
          <View className="space-y-3">
            <TouchableOpacity className="flex-row items-center justify-center py-4 border border-gray-200 rounded-xl active:scale-95">
              <Ionicons name="logo-google" size={20} color="#4285F4" />
              <Text className="ml-3 text-gray-700 font-medium">
                Continue with Google
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="flex-row items-center justify-center py-4 border border-gray-200 rounded-xl active:scale-95">
              <Ionicons name="logo-apple" size={20} color="#000000" />
              <Text className="ml-3 text-gray-700 font-medium">
                Continue with Apple
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sign Up Link */}
      <View className="p-6 border-t border-gray-100">
        <View className="flex-row justify-center items-center space-x-2">
          <Text className="text-gray-500">Don&apos;t have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
            <Text className="text-primary-600 font-semibold">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}