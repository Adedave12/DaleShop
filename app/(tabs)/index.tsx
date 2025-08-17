import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  Dimensions,
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from './../../contexts/ThemeContext';

const { width } = Dimensions.get('window');

// Mock data for demonstration
const categories = [
  { id: 1, name: 'Electronics', icon: 'phone-portrait-outline', color: '#3B82F6' },
  { id: 2, name: 'Fashion', icon: 'shirt-outline', color: '#EF4444' },
  { id: 3, name: 'Home', icon: 'home-outline', color: '#10B981' },
  { id: 4, name: 'Sports', icon: 'football-outline', color: '#F59E0B' },
];

const featuredProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.5,
    discount: 20,
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.8,
    discount: 15,
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 89,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.3,
    discount: 25,
  },
];

const deals = [
  {
    id: 1,
    title: 'Flash Sale',
    subtitle: 'Up to 50% OFF',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    color: '#EF4444',
  },
  {
    id: 2,
    title: 'New Arrivals',
    subtitle: 'Fresh & Trending',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    color: '#2563EB',
  },
];

export default function HomeScreen() {
  const { theme } = useTheme();

  const renderCategory = ({ item }) => (
    <Pressable className="items-center mx-2 w-20">
      <View 
        className="w-14 h-14 rounded-full justify-center items-center mb-2"
        style={{ backgroundColor: `${item.color}20` }}
      >
        <Ionicons name={item.icon} size={24} color={item.color} />
      </View>
      <Text 
        className="text-xs font-medium text-center"
        style={{ color: theme.text }}
      >
        {item.name}
      </Text>
    </Pressable>
  );

  const renderProduct = ({ item }) => (
    <View 
      className="w-40 mx-2 rounded-2xl shadow-lg shadow-black/10"
      style={{ backgroundColor: theme.card }}
    >
      <View className="relative">
        <Image 
          source={{ uri: item.image }} 
          className="w-full h-30 rounded-t-2xl"
          style={{ resizeMode: 'cover' }}
        />
        {item.discount > 0 && (
          <View 
            className="absolute top-2 left-2 px-2 py-1 rounded-xl"
            style={{ backgroundColor: theme.error }}
          >
            <Text className="text-white text-xs font-bold">-{item.discount}%</Text>
          </View>
        )}
        <Pressable 
          className="absolute top-2 right-2 rounded-2xl p-1.5"
          style={{ backgroundColor: theme.surface }}
        >
          <Ionicons name="heart-outline" size={20} color={theme.textSecondary} />
        </Pressable>
      </View>
      <View className="p-3">
        <Text 
          className="text-sm font-semibold mb-1"
          style={{ color: theme.text }}
          numberOfLines={2}
        >
          {item.name}
        </Text>
        <View className="flex-row items-center mb-2">
          <Ionicons name="star" size={14} color={theme.warning} />
          <Text 
            className="text-xs ml-1"
            style={{ color: theme.textSecondary }}
          >
            {item.rating}
          </Text>
        </View>
        <Text 
          className="text-base font-bold"
          style={{ color: theme.primary }}
        >
          ${item.price}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1" style={{ backgroundColor: theme.background }}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View 
        className="flex-row justify-between items-center px-6 pt-15 pb-5 shadow-lg shadow-black/10"
        style={{ backgroundColor: theme.surface }}
      >
        <View>
          <Text 
            className="text-base"
            style={{ color: theme.textSecondary }}
          >
            Hello! 👋
          </Text>
          <Text 
            className="text-2xl font-bold mt-1"
            style={{ color: theme.text }}
          >
            Welcome to DaleShop
          </Text>
        </View>
        <Pressable 
          className="relative p-3 rounded-xl"
          style={{ backgroundColor: theme.surfaceSecondary }}
        >
          <Ionicons name="notifications-outline" size={24} color={theme.text} />
          <View 
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{ backgroundColor: theme.error }}
          />
        </Pressable>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <Pressable 
          className="flex-row items-center mx-6 px-4 py-3 rounded-xl mb-5"
          style={{ backgroundColor: theme.input }}
          onPress={() => router.push('/search')}
        >
          <Ionicons name="search" size={20} color={theme.textMuted} />
          <Text 
            className="flex-1 ml-3 text-base"
            style={{ color: theme.textMuted }}
          >
            Search products...
          </Text>
          <Ionicons name="options-outline" size={20} color={theme.textMuted} />
        </Pressable>

        {/* Deals Banner */}
        <View className="px-6 mb-5 space-y-3">
          {deals.map((deal) => (
            <Pressable 
              key={deal.id} 
              className="flex-row items-center p-5 rounded-2xl overflow-hidden"
              style={{ backgroundColor: deal.color }}
            >
              <View className="flex-1">
                <Text className="text-white text-xl font-bold">{deal.title}</Text>
                <Text className="text-white text-sm opacity-90 mt-1">{deal.subtitle}</Text>
                <View className="flex-row items-center bg-white/20 px-3 py-1.5 rounded-full mt-3 self-start">
                  <Text className="text-white text-xs font-semibold mr-1">Shop Now</Text>
                  <Ionicons name="arrow-forward" size={14} color="#ffffff" />
                </View>
              </View>
              <Image source={{ uri: deal.image }} className="w-20 h-20 rounded-xl" />
            </Pressable>
          ))}
        </View>

        {/* Categories */}
        <View className="mb-6">
          <Text 
            className="text-xl font-bold px-6 mb-4"
            style={{ color: theme.text }}
          >
            Categories
          </Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          />
        </View>

        {/* Featured Products */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center px-6 mb-4">
            <Text 
              className="text-xl font-bold"
              style={{ color: theme.text }}
            >
              Featured Products
            </Text>
            <Pressable onPress={() => router.push('/shop')}>
              <Text 
                className="text-sm font-semibold"
                style={{ color: theme.primary }}
              >
                See All
              </Text>
            </Pressable>
          </View>
          <FlatList
            data={featuredProducts}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          />
        </View>

        {/* Quick Actions */}
        <View className="mb-6">
          <Text 
            className="text-xl font-bold px-6 mb-4"
            style={{ color: theme.text }}
          >
            Quick Actions
          </Text>
          <View className="flex-row justify-around px-6">
            <Pressable 
              className="items-center p-4 rounded-2xl min-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
            >
              <Ionicons name="flash" size={24} color={theme.warning} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
              >
                Flash Sale
              </Text>
            </Pressable>
            <Pressable 
              className="items-center p-4 rounded-2xl min-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
            >
              <Ionicons name="gift" size={24} color={theme.error} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
              >
                Gifts
              </Text>
            </Pressable>
            <Pressable 
              className="items-center p-4 rounded-2xl min-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
            >
              <Ionicons name="star" size={24} color={theme.success} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
              >
                Best Rated
              </Text>
            </Pressable>
            <Pressable 
              className="items-center p-4 rounded-2xl min-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
            >
              <Ionicons name="pricetag" size={24} color={theme.accent} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
              >
                Deals
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View className="h-5" />
      </ScrollView>
    </View>
  );
}