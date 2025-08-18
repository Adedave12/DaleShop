import { Ionicons } from '@expo/vector-icons';
import { useSignUp, useOAuth } from '@clerk/clerk-expo';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import FormInput from '../../components/ui/FormInput';
import { RegisterFormData, registerSchema } from '../../types/schema';

export default function RegisterScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const { startOAuthFlow: startGoogleOAuth } = useOAuth({ strategy: "oauth_google" });
  const { startOAuthFlow: startAppleOAuth } = useOAuth({ strategy: "oauth_apple" });
  
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });

  // Watch password to show strength indicator
  const password = watch('password', '');

  const handleGoogleSignUp = async () => {
    try {
      setIsLoading(true);
      const { createdSessionId, setActive } = await startGoogleOAuth();
      
      if (createdSessionId) {
        setActive!({ session: createdSessionId });
        router.replace("/(tabs)");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.errors?.[0]?.message || "Google sign-up failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAppleSignUp = async () => {
    try {
      setIsLoading(true);
      const { createdSessionId, setActive } = await startAppleOAuth();
      
      if (createdSessionId) {
        setActive!({ session: createdSessionId });
        router.replace("/(tabs)");
      }
    } catch (err: any) {
      Alert.alert("Error", err?.errors?.[0]?.message || "Apple sign-up failed");
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { strength: 0, text: '', color: '#E5E7EB' };
    
    let strength = 0;
    
    if (pwd.length >= 6) strength += 1;
    if (pwd.length >= 8) strength += 1;
    if (/[a-z]/.test(pwd)) strength += 1;
    if (/[A-Z]/.test(pwd)) strength += 1;
    if (/\d/.test(pwd)) strength += 1;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) strength += 1;
    
    if (strength <= 2) return { strength, text: 'Weak', color: '#EF4444' };
    if (strength <= 4) return { strength, text: 'Medium', color: '#F59E0B' };
    return { strength, text: 'Strong', color: '#10B981' };
  };

  const passwordStrength = getPasswordStrength(password);

  const onSignUpPress = async (data: RegisterFormData) => {
    if (!isLoaded || !agreedToTerms) {
      Alert.alert('Error', 'Please agree to the Terms of Service and Privacy Policy');
      return;
    }

    setIsLoading(true);

    try {
      await signUp.create({
        firstName: data.firstName,
        lastName: data.lastName,
        emailAddress: data.email,
        password: data.password,
      });

      // Send email verification
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      setPendingVerification(true);
    } catch (err: any) {
      Alert.alert("Error", err?.errors?.[0]?.message || "Failed to create account");
    } finally {
      setIsLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded) return;

    setIsLoading(true);

    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: verificationCode,
      });

      if (completeSignUp.status === 'complete') {
        await setActive({ session: completeSignUp.createdSessionId });
        reset();
        router.replace('/(tabs)');
      }
    } catch (err: any) {
      Alert.alert("Error", err?.errors?.[0]?.message || "Verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Verification screen
  if (pendingVerification) {
    return (
      <View className="flex-1 bg-white">
        <StatusBar style="dark" />
        <View className="flex-1 justify-center px-6">
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-blue-100 rounded-full items-center justify-center mb-4">
              <Ionicons name="mail" size={40} color="#3B82F6" />
            </View>
            <Text className="text-2xl font-bold text-gray-900 mb-2">Check Your Email</Text>
            <Text className="text-base text-gray-500 text-center">
              We&apos;ve sent a verification code to your email address
            </Text>
          </View>

          <FormInput
            label="Verification Code"
            placeholder="Enter 6-digit code"
            value={verificationCode}
            onChangeText={setVerificationCode}
            keyboardType="number-pad"
            maxLength={6}
            autoFocus
          />

          <Pressable
            className={`py-4 rounded-xl mb-4 items-center ${
              verificationCode.length === 6 && !isLoading
                ? "bg-blue-500"
                : "bg-gray-400"
            }`}
            onPress={onVerifyPress}
            disabled={verificationCode.length !== 6 || isLoading}
          >
            <Text className="text-white text-lg font-semibold">
              {isLoading ? "Verifying..." : "Verify Email"}
            </Text>
          </Pressable>

          <Pressable
            className="py-3 items-center"
            onPress={() => setPendingVerification(false)}
          >
            <Text className="text-blue-500 font-semibold">Back to Sign Up</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <StatusBar style="dark" />
      
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="pt-15 px-6 pb-8">
          <Pressable 
            className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mb-6" 
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#374151" />
          </Pressable>
          
          <View className="mb-5">
            <Text className="text-3xl font-bold text-gray-900 mb-2">Create Account</Text>
            <Text className="text-base text-gray-500 leading-6">Join DaleShop to start your shopping journey</Text>
          </View>
        </View>

        {/* Form */}
        <View className="px-6">
          {/* Name Fields */}
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Controller
                control={control}
                name="firstName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                    label="First Name"
                    placeholder="John"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.firstName?.message}
                    autoCapitalize="words"
                    leftIcon="person-outline"
                  />
                )}
              />
            </View>
            
            <View className="flex-1">
              <Controller
                control={control}
                name="lastName"
                render={({ field: { onChange, onBlur, value } }) => (
                  <FormInput
                    label="Last Name"
                    placeholder="Doe"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.lastName?.message}
                    autoCapitalize="words"
                    leftIcon="person-outline"
                  />
                )}
              />
            </View>
          </View>

          {/* Email */}
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormInput
                label="Email Address"
                placeholder="john.doe@example.com"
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

          {/* Password */}
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <View>
                <FormInput
                  label="Password"
                  placeholder="Create a strong password"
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
                {/* Password Strength Indicator */}
                {password && (
                  <View className="flex-row items-center mt-2 mb-2">
                    <View className="flex-1 h-1 bg-gray-200 rounded-sm mr-3 overflow-hidden">
                      <View 
                        className="h-full rounded-sm"
                        style={{ 
                          width: `${(passwordStrength.strength / 6) * 100}%`,
                          backgroundColor: passwordStrength.color
                        }} 
                      />
                    </View>
                    <Text 
                      className="text-xs font-semibold min-w-15"
                      style={{ color: passwordStrength.color }}
                    >
                      {passwordStrength.text}
                    </Text>
                  </View>
                )}
              </View>
            )}
          />

          {/* Confirm Password */}
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <FormInput
                label="Confirm Password"
                placeholder="Confirm your password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.confirmPassword?.message}
                isPassword
                showPassword={showConfirmPassword}
                onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
                autoCapitalize="none"
                leftIcon="lock-closed-outline"
              />
            )}
          />

          {/* Terms and Conditions */}
          <View className="flex-row items-start mb-6 px-1">
            <Pressable 
              className="mr-3 mt-0.5"
              onPress={() => setAgreedToTerms(!agreedToTerms)}
            >
              <Ionicons 
                name={agreedToTerms ? "checkbox" : "square-outline"} 
                size={24} 
                color={agreedToTerms ? "#3B82F6" : "#9CA3AF"} 
              />
            </Pressable>
            <View className="flex-1">
              <Text className="text-sm text-gray-500 leading-5">
                I agree to the{' '}
                <Text className="text-blue-500 font-semibold">Terms of Service</Text>
                {' '}and{' '}
                <Text className="text-blue-500 font-semibold">Privacy Policy</Text>
              </Text>
            </View>
          </View>

          {/* Register Button */}
          <Pressable
            className={`flex-row justify-center items-center py-4 rounded-xl mb-2 ${
              (!isValid || isLoading || !agreedToTerms)
                ? "bg-gray-400"
                : "bg-blue-500 shadow-lg"
            }`}
            style={(!isValid || isLoading || !agreedToTerms) ? {} : {
              shadowColor: '#3B82F6',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 6,
            }}
            onPress={handleSubmit(onSignUpPress)}
            disabled={!isValid || isLoading || !agreedToTerms}
          >
            {isLoading && (
              <Ionicons name="refresh" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            )}
            <Text className="text-white text-lg font-semibold">
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Text>
          </Pressable>

          {/* Social Login Section */}
          <View className="my-6">
            {/* Divider */}
            <View className="flex-row items-center mb-6">
              <View className="flex-1 h-px bg-gray-200" />
              <Text className="mx-4 text-sm text-gray-400 font-medium">Or sign up with</Text>
              <View className="flex-1 h-px bg-gray-200" />
            </View>

            {/* Social Buttons */}
            <View className="flex-row gap-3">
              <Pressable 
                className="flex-1 flex-row items-center justify-center py-3 px-4 border border-gray-200 rounded-xl bg-white gap-2"
                onPress={handleGoogleSignUp}
                disabled={isLoading}
              >
                <Ionicons name="logo-google" size={20} color="#4285F4" />
                <Text className="text-base font-semibold text-gray-700">Google</Text>
              </Pressable>
              
              <Pressable 
                className="flex-1 flex-row items-center justify-center py-3 px-4 border border-gray-200 rounded-xl bg-white gap-2"
                onPress={handleAppleSignUp}
                disabled={isLoading}
              >
                <Ionicons name="logo-apple" size={20} color="#000000" />
                <Text className="text-base font-semibold text-gray-700">Apple</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Spacer */}
        <View className="h-8" />
      </ScrollView>

      {/* Bottom Sign In Link */}
      <View className="px-6 py-6 border-t border-gray-100">
        <View className="flex-row justify-center items-center">
          <Text className="text-base text-gray-500">Already have an account? </Text>
          <Pressable onPress={() => router.push('/(auth)/login')}>
            <Text className="text-base text-blue-500 font-semibold">Sign In</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}