import React from 'react';
import { View, Text, Pressable, Image, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  return (
    <View className="flex-1 bg-white">
      <StatusBar style="light" />
      
      {/* Hero Section with Background Image */}
      <View className="flex-1 relative">
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
          }}
          className="absolute w-full h-full"
          style={{ resizeMode: 'cover' }}
        />
        
        {/* Overlay */}
        <View className="absolute w-full h-full bg-blue-600/80" />
        
        {/* Content */}
        <View className="flex-1 justify-end px-6 pb-15">
          {/* Floating Product Cards */}
          <View className="absolute top-24 left-0 right-0 h-48">
            <View 
              className="absolute w-20 h-20 rounded-2xl bg-white shadow-lg overflow-hidden"
              style={{
                top: 20,
                left: 30,
                transform: [{ rotate: '-10deg' }],
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80'
                }}
                className="w-full h-full"
                style={{ resizeMode: 'cover' }}
              />
            </View>
            
            <View 
              className="absolute w-20 h-20 rounded-2xl bg-white shadow-lg overflow-hidden"
              style={{
                top: 60,
                right: 40,
                transform: [{ rotate: '15deg' }],
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80'
                }}
                className="w-full h-full"
                style={{ resizeMode: 'cover' }}
              />
            </View>
            
            <View 
              className="absolute w-20 h-20 rounded-2xl bg-white shadow-lg overflow-hidden"
              style={{
                top: 120,
                left: width * 0.4,
                transform: [{ rotate: '-5deg' }],
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80'
                }}
                className="w-full h-full"
                style={{ resizeMode: 'cover' }}
              />
            </View>
          </View>
          
          <View className="items-center mb-5">
            {/* App Logo/Name */}
            <View className="bg-white/10 px-5 py-2.5 rounded-full mb-5">
              <Text className="text-white text-5xl font-bold tracking-wider">
                Dale<Text className="text-amber-400">Shop</Text>
              </Text>
            </View>
            
            <Text className="text-white text-base text-center opacity-95 leading-6 mb-5">
              🛍️ Discover amazing products{'\n'}
              ⚡ Lightning fast delivery{'\n'}
              💎 Unbeatable prices
            </Text>
            
            {/* Feature badges */}
            <View className="flex-row justify-center gap-3">
              <View className="flex-row items-center bg-white/20 px-3 py-1.5 rounded-full gap-1">
                <Ionicons name="shield-checkmark" size={16} color="#10b981" />
                <Text className="text-white text-xs font-semibold">Secure</Text>
              </View>
              <View className="flex-row items-center bg-white/20 px-3 py-1.5 rounded-full gap-1">
                <Ionicons name="flash" size={16} color="#f59e0b" />
                <Text className="text-white text-xs font-semibold">Fast</Text>
              </View>
              <View className="flex-row items-center bg-white/20 px-3 py-1.5 rounded-full gap-1">
                <Ionicons name="heart" size={16} color="#ef4444" />
                <Text className="text-white text-xs font-semibold">Trusted</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Action Section */}
      <View className="px-6 py-8 bg-white">
        {/* Stats */}
        <View className="flex-row justify-around mb-6 py-4 bg-slate-50 rounded-2xl">
          <View className="items-center">
            <Text className="text-lg font-bold text-blue-800">10K+</Text>
            <Text className="text-xs text-gray-500 mt-1">Products</Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-bold text-blue-800">50K+</Text>
            <Text className="text-xs text-gray-500 mt-1">Happy Customers</Text>
          </View>
          <View className="items-center">
            <Text className="text-lg font-bold text-blue-800">4.9⭐</Text>
            <Text className="text-xs text-gray-500 mt-1">Rating</Text>
          </View>
        </View>
        
        <Pressable
          className="flex-row py-4 rounded-2xl mb-4 items-center justify-center bg-blue-600 shadow-lg"
          style={{
            shadowColor: '#2563eb',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
          }}
          onPress={() => router.push('/(auth)/login')}
        >
          <Ionicons name="rocket" size={20} color="#ffffff" style={{ marginRight: 8 }} />
          <Text className="text-white text-lg font-semibold">Get Started</Text>
        </Pressable>
        
        <Pressable
          className="flex-row py-4 rounded-2xl mb-4 items-center justify-center bg-white border-2 border-gray-200"
          onPress={() => router.push('/(tabs)')}
        >
          <Ionicons name="eye" size={20} color="#374151" style={{ marginRight: 8 }} />
          <Text className="text-gray-700 text-lg font-semibold">Browse as Guest</Text>
        </Pressable>
        
        <View className="flex-row justify-center items-center pt-4">
          <Text className="text-gray-500">Already have an account? </Text>
          <Pressable onPress={() => router.push('/(auth)/login')}>
            <Text className="text-blue-600 font-semibold">Sign In →</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}