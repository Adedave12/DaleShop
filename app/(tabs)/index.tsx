import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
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
    <Pressable style={styles.categoryItem}>
      <View style={[styles.categoryIcon, { backgroundColor: `${item.color}20` }]}>
        <Ionicons name={item.icon} size={24} color={item.color} />
      </View>
      <Text style={[styles.categoryText, { color: theme.text }]}>{item.name}</Text>
    </Pressable>
  );

  const renderProduct = ({ item }) => (
    <View style={[styles.productCard, { backgroundColor: theme.card }]}>
      <View style={styles.productImageContainer}>
        <Image source={{ uri: item.image }} style={styles.productImage} />
        {item.discount > 0 && (
          <View style={[styles.discountBadge, { backgroundColor: theme.error }]}>
            <Text style={styles.discountText}>-{item.discount}%</Text>
          </View>
        )}
        <Pressable style={[styles.favoriteButton, { backgroundColor: theme.surface }]}>
          <Ionicons name="heart-outline" size={20} color={theme.textSecondary} />
        </Pressable>
      </View>
      <View style={styles.productInfo}>
        <Text style={[styles.productName, { color: theme.text }]} numberOfLines={2}>
          {item.name}
        </Text>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={14} color={theme.warning} />
          <Text style={[styles.rating, { color: theme.textSecondary }]}>{item.rating}</Text>
        </View>
        <Text style={[styles.productPrice, { color: theme.primary }]}>${item.price}</Text>
      </View>
    </View>
  );

  const styles = createStyles(theme);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <View>
          <Text style={[styles.greeting, { color: theme.textSecondary }]}>Hello! 👋</Text>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Welcome to DaleShop</Text>
        </View>
        <Pressable style={[styles.notificationButton, { backgroundColor: theme.surfaceSecondary }]}>
          <Ionicons name="notifications-outline" size={24} color={theme.text} />
          <View style={[styles.notificationBadge, { backgroundColor: theme.error }]} />
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <Pressable 
          style={[styles.searchBar, { backgroundColor: theme.input }]}
          onPress={() => router.push('/search')}
        >
          <Ionicons name="search" size={20} color={theme.textMuted} />
          <Text style={[styles.searchPlaceholder, { color: theme.textMuted }]}>Search products...</Text>
          <Ionicons name="options-outline" size={20} color={theme.textMuted} />
        </Pressable>

        {/* Deals Banner */}
        <View style={styles.dealsContainer}>
          {deals.map((deal) => (
            <Pressable key={deal.id} style={[styles.dealCard, { backgroundColor: deal.color }]}>
              <View style={styles.dealContent}>
                <Text style={styles.dealTitle}>{deal.title}</Text>
                <Text style={styles.dealSubtitle}>{deal.subtitle}</Text>
                <View style={styles.dealButton}>
                  <Text style={styles.dealButtonText}>Shop Now</Text>
                  <Ionicons name="arrow-forward" size={14} color="#ffffff" />
                </View>
              </View>
              <Image source={{ uri: deal.image }} style={styles.dealImage} />
            </Pressable>
          ))}
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Featured Products</Text>
            <Pressable onPress={() => router.push('/shop')}>
              <Text style={[styles.seeAllText, { color: theme.primary }]}>See All</Text>
            </Pressable>
          </View>
          <FlatList
            data={featuredProducts}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.productsList}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <Pressable style={[styles.actionButton, { backgroundColor: theme.surfaceSecondary }]}>
              <Ionicons name="flash" size={24} color={theme.warning} />
              <Text style={[styles.actionText, { color: theme.text }]}>Flash Sale</Text>
            </Pressable>
            <Pressable style={[styles.actionButton, { backgroundColor: theme.surfaceSecondary }]}>
              <Ionicons name="gift" size={24} color={theme.error} />
              <Text style={[styles.actionText, { color: theme.text }]}>Gifts</Text>
            </Pressable>
            <Pressable style={[styles.actionButton, { backgroundColor: theme.surfaceSecondary }]}>
              <Ionicons name="star" size={24} color={theme.success} />
              <Text style={[styles.actionText, { color: theme.text }]}>Best Rated</Text>
            </Pressable>
            <Pressable style={[styles.actionButton, { backgroundColor: theme.surfaceSecondary }]}>
              <Ionicons name="pricetag" size={24} color={theme.accent} />
              <Text style={[styles.actionText, { color: theme.text }]}>Deals</Text>
            </Pressable>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  greeting: {
    fontSize: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  notificationButton: {
    position: 'relative',
    padding: 12,
    borderRadius: 12,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  content: {
    flex: 1,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  dealsContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
    gap: 12,
  },
  dealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  dealContent: {
    flex: 1,
  },
  dealTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  dealSubtitle: {
    color: '#ffffff',
    fontSize: 14,
    opacity: 0.9,
    marginTop: 4,
  },
  dealButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  dealButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    marginRight: 4,
  },
  dealImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 80,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  productsList: {
    paddingHorizontal: 20,
  },
  productCard: {
    width: 160,
    marginHorizontal: 8,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  productImageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    borderRadius: 16,
    padding: 6,
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  rating: {
    fontSize: 12,
    marginLeft: 4,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
  },
  actionButton: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    minWidth: 80,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 20,
  },
});