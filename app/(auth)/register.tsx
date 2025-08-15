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

export default function RegisterScreen() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    const { firstName, lastName, email, password, confirmPassword } = formData;

    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Success', 'Account created successfully!', [
        { text: 'OK', onPress: () => router.replace('/(tabs)') }
      ]);
    }, 1500);
  };

  const updateFormData = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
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
            Create Account
          </Text>
          <Text className="text-gray-500 text-base">
            Join DaleShop to start shopping
          </Text>
        </View>

        {/* Form */}
        <View className="px-6 space-y-6">
          {/* Name Inputs */}
          <View className="flex-row space-x-4">
            <View className="flex-1 space-y-2">
              <Text className="text-gray-700 font-medium">First Name</Text>
              <View className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <TextInput
                  className="text-gray-900 text-base"
                  placeholder="First name"
                  value={formData.firstName}
                  onChangeText={(value: string) => updateFormData('firstName', value)}
                  autoCapitalize="words"
                />
              </View>
            </View>
            
            <View className="flex-1 space-y-2">
              <Text className="text-gray-700 font-medium">Last Name</Text>
              <View className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <TextInput
                  className="text-gray-900 text-base"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChangeText={(value: string) => updateFormData('lastName', value)}
                  autoCapitalize="words"
                />
              </View>
            </View>
          </View>

          {/* Email Input */}
          <View className="space-y-2">
            <Text className="text-gray-700 font-medium">Email Address</Text>
            <View className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <TextInput
                className="text-gray-900 text-base"
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(value: string) => updateFormData('email', value)}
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
                value={formData.password}
                onChangeText={(value: string) => updateFormData('password', value)}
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

          {/* Confirm Password Input */}
          <View className="space-y-2">
            <Text className="text-gray-700 font-medium">Confirm Password</Text>
            <View className="bg-gray-50 rounded-xl p-4 border border-gray-200 flex-row items-center">
              <TextInput
                className="flex-1 text-gray-900 text-base"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChangeText={(value: string) => updateFormData('confirmPassword', value)}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                className="ml-2"
              >
                <Ionicons
                  name={showConfirmPassword ? 'eye-off' : 'eye'}
                  size={20}
                  color="#9CA3AF"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Terms and Privacy */}
          <View className="bg-gray-50 p-4 rounded-xl">
            <Text className="text-gray-600 text-sm leading-5">
              By creating an account, you agree to our{' '}
              <Text className="text-primary-600 font-medium">Terms of Service</Text>
              {' '}and{' '}
              <Text className="text-primary-600 font-medium">Privacy Policy</Text>
            </Text>
          </View>

          {/* Register Button */}
          <TouchableOpacity
            className={`py-4 rounded-xl items-center ${
              isLoading ? 'bg-gray-300' : 'bg-primary-600'
            } active:scale-95`}
            onPress={handleRegister}
            disabled={isLoading}
          >
            <Text className="text-white text-lg font-semibold">
              {isLoading ? 'Creating Account...' : 'Create Account'}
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

        {/* Spacer */}
        <View className="h-8" />
      </ScrollView>

      {/* Bottom Sign In Link */}
      <View className="p-6 border-t border-gray-100">
        <View className="flex-row justify-center items-center space-x-2">
          <Text className="text-gray-500">Already have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
            <Text className="text-primary-600 font-semibold">Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}