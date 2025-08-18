import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  Dimensions,
  FlatList,
  Alert,
  Modal,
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
    originalPrice: 374,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.5,
    discount: 20,
    category: 'Electronics',
    description: 'Premium noise-cancelling wireless headphones with superior sound quality.',
    inStock: true,
    stock: 15,
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199,
    originalPrice: 234,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.8,
    discount: 15,
    category: 'Electronics',
    description: 'Advanced fitness tracking with heart rate monitor and GPS.',
    inStock: true,
    stock: 8,
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 89,
    originalPrice: 119,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.3,
    discount: 25,
    category: 'Sports',
    description: 'Lightweight running shoes with advanced cushioning technology.',
    inStock: true,
    stock: 22,
  },
];

const deals = [
  {
    id: 1,
    title: 'Flash Sale',
    subtitle: 'Up to 50% OFF',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    color: '#EF4444',
    action: 'flash_sale',
  },
  {
    id: 2,
    title: 'New Arrivals',
    subtitle: 'Fresh & Trending',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    color: '#2563EB',
    action: 'new_arrivals',
  },
];

export default function HomeScreen() {
  const { theme } = useTheme();
  
  // State management
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductModal, setShowProductModal] = useState(false);

  // Add to cart functionality
  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item already in cart
        const updatedItems = prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        
        // Add notification
        addNotification(`Updated ${product.name} quantity in cart`);
        return updatedItems;
      } else {
        // Add new item to cart
        const newItem = { ...product, quantity };
        addNotification(`${product.name} added to cart!`);
        return [...prevItems, newItem];
      }
    });
  }, []);

  // Add notification
  const addNotification = useCallback((message) => {
    const notification = {
      id: Date.now(),
      message,
      timestamp: new Date().toLocaleTimeString(),
      read: false,
    };
    setNotifications(prev => [notification, ...prev.slice(0, 9)]); // Keep only 10 notifications
  }, []);

  // Toggle favorite
  const toggleFavorite = useCallback((product) => {
    setFavorites(prevFavorites => {
      const isFavorite = prevFavorites.some(fav => fav.id === product.id);
      
      if (isFavorite) {
        addNotification(`${product.name} removed from favorites`);
        return prevFavorites.filter(fav => fav.id !== product.id);
      } else {
        addNotification(`${product.name} added to favorites!`);
        return [...prevFavorites, product];
      }
    });
  }, []);

  // Handle category click
  const handleCategoryPress = useCallback((category) => {
    addNotification(`Browsing ${category.name} category`);
    // Navigate to category page
    router.push(`/category/${category.id}`);
  }, []);

  // Handle deal click
  const handleDealPress = useCallback((deal) => {
    addNotification(`Checking out ${deal.title}!`);
    if (deal.action === 'flash_sale') {
      router.push('/flash-sale');
    } else if (deal.action === 'new_arrivals') {
      router.push('/new-arrivals');
    }
  }, []);

  // Handle product click
  const handleProductPress = useCallback((product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  }, []);

  // Handle quick action press
  const handleQuickActionPress = useCallback((action) => {
    addNotification(`Navigating to ${action}`);
    switch (action) {
      case 'flash_sale':
        router.push('/flash-sale');
        break;
      case 'gifts':
        router.push('/gifts');
        break;
      case 'best_rated':
        router.push('/best-rated');
        break;
      case 'deals':
        router.push('/deals');
        break;
    }
  }, []);

  // Mark notifications as read
  const markNotificationsAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  }, []);

  // Clear all notifications
  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
    setShowNotifications(false);
  }, []);

  // Get cart count
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  const renderCategory = ({ item }) => (
    <Pressable 
      className="items-center mx-2 w-20"
      onPress={() => handleCategoryPress(item)}
      style={({ pressed }) => ({
        opacity: pressed ? 0.7 : 1,
        transform: [{ scale: pressed ? 0.95 : 1 }],
      })}
    >
      <View 
        className="w-14 h-14 rounded-full justify-center items-center mb-2 border-2 border-transparent"
        style={{ backgroundColor: `${item.color}20` }}
      >
        <Ionicons name={item.icon} size={24} color={item.color} />
      </View>
      <Text 
        className="text-xs font-medium text-center"
        style={{ color: theme.text }}
        numberOfLines={1}
      >
        {item.name}
      </Text>
    </Pressable>
  );

  const renderProduct = ({ item }) => {
    const isFavorite = favorites.some(fav => fav.id === item.id);
    
    return (
      <Pressable
        className="w-40 mx-2 rounded-2xl shadow-lg shadow-black/10"
        style={{ backgroundColor: theme.card }}
        onPress={() => handleProductPress(item)}
      >
        <View className="relative">
          <Image 
            source={{ uri: item.image }} 
            className="w-full h-32 rounded-t-2xl"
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
            onPress={() => toggleFavorite(item)}
          >
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={20} 
              color={isFavorite ? theme.error : theme.textSecondary} 
            />
          </Pressable>
          
          {/* Quick Add to Cart Button */}
          <Pressable 
            className="absolute bottom-2 right-2 rounded-full p-2"
            style={{ backgroundColor: theme.primary }}
            onPress={() => addToCart(item)}
          >
            <Ionicons name="add" size={16} color="white" />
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
            <Text 
              className="text-xs ml-2"
              style={{ color: theme.textSecondary }}
            >
              ({item.stock} left)
            </Text>
          </View>
          <View className="flex-row items-center">
            <Text 
              className="text-base font-bold"
              style={{ color: theme.primary }}
            >
              ${item.price}
            </Text>
            {item.originalPrice && (
              <Text 
                className="text-xs ml-2 line-through"
                style={{ color: theme.textSecondary }}
              >
                ${item.originalPrice}
              </Text>
            )}
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <View className="flex-1" style={{ backgroundColor: theme.background }}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View 
        className="flex-row justify-between items-center px-6 pt-12 pb-4 shadow-lg shadow-black/10"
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
          {cartCount > 0 && (
            <Text 
              className="text-sm mt-1"
              style={{ color: theme.primary }}
            >
              {cartCount} item{cartCount > 1 ? 's' : ''} in cart
            </Text>
          )}
        </View>
        <Pressable 
          className="relative p-3 rounded-xl"
          style={{ backgroundColor: theme.surfaceSecondary }}
          onPress={() => {
            setShowNotifications(true);
            markNotificationsAsRead();
          }}
        >
          <Ionicons name="notifications-outline" size={24} color={theme.text} />
          {unreadNotificationCount > 0 && (
            <View 
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full items-center justify-center"
              style={{ backgroundColor: theme.error }}
            >
              <Text className="text-white text-xs font-bold">
                {unreadNotificationCount > 9 ? '9+' : unreadNotificationCount}
              </Text>
            </View>
          )}
        </Pressable>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <Pressable 
          className="flex-row items-center mx-6 px-4 py-3 rounded-xl mb-5 mt-4"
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
        <View className="px-6 mb-5">
          {deals.map((deal, index) => (
            <Pressable 
              key={deal.id} 
              className={`flex-row items-center p-5 rounded-2xl overflow-hidden ${index > 0 ? 'mt-3' : ''}`}
              style={{ backgroundColor: deal.color }}
              onPress={() => handleDealPress(deal)}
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
          <View className="flex-row justify-between px-6">
            <Pressable 
              className="items-center p-4 rounded-2xl flex-1 mx-1 max-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
              onPress={() => handleQuickActionPress('flash_sale')}
            >
              <Ionicons name="flash" size={24} color={theme.warning} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
                numberOfLines={2}
              >
                Flash Sale
              </Text>
            </Pressable>
            <Pressable 
              className="items-center p-4 rounded-2xl flex-1 mx-1 max-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
              onPress={() => handleQuickActionPress('gifts')}
            >
              <Ionicons name="gift" size={24} color={theme.error} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
                numberOfLines={2}
              >
                Gifts
              </Text>
            </Pressable>
            <Pressable 
              className="items-center p-4 rounded-2xl flex-1 mx-1 max-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
              onPress={() => handleQuickActionPress('best_rated')}
            >
              <Ionicons name="star" size={24} color={theme.success} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
                numberOfLines={2}
              >
                Best Rated
              </Text>
            </Pressable>
            <Pressable 
              className="items-center p-4 rounded-2xl flex-1 mx-1 max-w-[80px]"
              style={{ backgroundColor: theme.surfaceSecondary }}
              onPress={() => handleQuickActionPress('deals')}
            >
              <Ionicons name="pricetag" size={24} color={theme.accent} />
              <Text 
                className="text-xs font-medium mt-2 text-center"
                style={{ color: theme.text }}
                numberOfLines={2}
              >
                Deals
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View className="h-20" />
      </ScrollView>

      {/* Notifications Modal */}
      <Modal
        visible={showNotifications}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowNotifications(false)}
      >
        <View className="flex-1" style={{ backgroundColor: theme.background }}>
          <View 
            className="flex-row justify-between items-center p-6 border-b"
            style={{ 
              backgroundColor: theme.surface,
              borderBottomColor: theme.border 
            }}
          >
            <Text 
              className="text-xl font-bold"
              style={{ color: theme.text }}
            >
              Notifications
            </Text>
            <View className="flex-row space-x-4">
              <Pressable onPress={clearAllNotifications}>
                <Text 
                  className="text-sm font-medium"
                  style={{ color: theme.error }}
                >
                  Clear All
                </Text>
              </Pressable>
              <Pressable onPress={() => setShowNotifications(false)}>
                <Ionicons name="close" size={24} color={theme.text} />
              </Pressable>
            </View>
          </View>
          
          <ScrollView className="flex-1">
            {notifications.length === 0 ? (
              <View className="flex-1 justify-center items-center py-20">
                <Ionicons name="notifications-off" size={64} color={theme.textSecondary} />
                <Text 
                  className="text-lg font-medium mt-4"
                  style={{ color: theme.textSecondary }}
                >
                  No notifications yet
                </Text>
              </View>
            ) : (
              notifications.map((notification) => (
                <View 
                  key={notification.id}
                  className="p-4 border-b"
                  style={{ 
                    backgroundColor: notification.read ? theme.background : theme.surfaceSecondary,
                    borderBottomColor: theme.border 
                  }}
                >
                  <Text 
                    className="text-base font-medium"
                    style={{ color: theme.text }}
                  >
                    {notification.message}
                  </Text>
                  <Text 
                    className="text-sm mt-1"
                    style={{ color: theme.textSecondary }}
                  >
                    {notification.timestamp}
                  </Text>
                </View>
              ))
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* Product Detail Modal */}
      <Modal
        visible={showProductModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowProductModal(false)}
      >
        {selectedProduct && (
          <View className="flex-1" style={{ backgroundColor: theme.background }}>
            <View 
              className="flex-row justify-between items-center p-6 border-b"
              style={{ 
                backgroundColor: theme.surface,
                borderBottomColor: theme.border 
              }}
            >
              <Text 
                className="text-xl font-bold flex-1"
                style={{ color: theme.text }}
                numberOfLines={1}
              >
                {selectedProduct.name}
              </Text>
              <Pressable onPress={() => setShowProductModal(false)}>
                <Ionicons name="close" size={24} color={theme.text} />
              </Pressable>
            </View>
            
            <ScrollView className="flex-1">
              <Image 
                source={{ uri: selectedProduct.image }} 
                className="w-full h-80"
                style={{ resizeMode: 'cover' }}
              />
              
              <View className="p-6">
                <View className="flex-row justify-between items-start mb-4">
                  <View className="flex-1">
                    <Text 
                      className="text-2xl font-bold mb-2"
                      style={{ color: theme.text }}
                    >
                      {selectedProduct.name}
                    </Text>
                    <Text 
                      className="text-base mb-2"
                      style={{ color: theme.textSecondary }}
                    >
                      {selectedProduct.description}
                    </Text>
                    <View className="flex-row items-center">
                      <Ionicons name="star" size={16} color={theme.warning} />
                      <Text 
                        className="text-base ml-1 font-medium"
                        style={{ color: theme.text }}
                      >
                        {selectedProduct.rating}
                      </Text>
                      <Text 
                        className="text-sm ml-4"
                        style={{ color: theme.success }}
                      >
                        {selectedProduct.stock} in stock
                      </Text>
                    </View>
                  </View>
                  
                  <Pressable 
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: theme.surfaceSecondary }}
                    onPress={() => toggleFavorite(selectedProduct)}
                  >
                    <Ionicons 
                      name={favorites.some(fav => fav.id === selectedProduct.id) ? "heart" : "heart-outline"} 
                      size={24} 
                      color={favorites.some(fav => fav.id === selectedProduct.id) ? theme.error : theme.textSecondary} 
                    />
                  </Pressable>
                </View>
                
                <View className="flex-row items-center mb-6">
                  <Text 
                    className="text-3xl font-bold"
                    style={{ color: theme.primary }}
                  >
                    ${selectedProduct.price}
                  </Text>
                  {selectedProduct.originalPrice && (
                    <Text 
                      className="text-lg ml-3 line-through"
                      style={{ color: theme.textSecondary }}
                    >
                      ${selectedProduct.originalPrice}
                    </Text>
                  )}
                  {selectedProduct.discount > 0 && (
                    <View 
                      className="px-3 py-1 rounded-full ml-3"
                      style={{ backgroundColor: theme.error }}
                    >
                      <Text className="text-white text-sm font-bold">
                        -{selectedProduct.discount}% OFF
                      </Text>
                    </View>
                  )}
                </View>
                
                <Pressable 
                  className="flex-row items-center justify-center p-4 rounded-xl"
                  style={{ backgroundColor: theme.primary }}
                  onPress={() => {
                    addToCart(selectedProduct);
                    setShowProductModal(false);
                  }}
                >
                  <Ionicons name="cart" size={24} color="white" />
                  <Text className="text-white text-lg font-bold ml-2">
                    Add to Cart
                  </Text>
                </Pressable>
              </View>
            </ScrollView>
          </View>
        )}
      </Modal>
    </View>
  );
}