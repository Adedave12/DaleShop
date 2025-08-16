import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
  TextInput,
  FlatList,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './../../contexts/ThemeContext';

const { width } = Dimensions.get('window');

// Mock data
const categories = [
  'All',
  'Electronics',
  'Fashion',
  'Home',
  'Sports',
  'Beauty',
  'Books',
];

const products = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 299,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.5,
    reviews: 128,
    category: 'Electronics',
    isNew: false,
    isFavorite: false,
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    price: 199,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.8,
    reviews: 256,
    category: 'Electronics',
    isNew: true,
    isFavorite: true,
  },
  {
    id: 3,
    name: 'Premium Running Shoes',
    price: 89,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.3,
    reviews: 89,
    category: 'Sports',
    isNew: false,
    isFavorite: false,
  },
  {
    id: 4,
    name: 'Vintage Leather Jacket',
    price: 159,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.6,
    reviews: 45,
    category: 'Fashion',
    isNew: true,
    isFavorite: false,
  },
  {
    id: 5,
    name: 'Modern Table Lamp',
    price: 79,
    originalPrice: 99,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.4,
    reviews: 67,
    category: 'Home',
    isNew: false,
    isFavorite: true,
  },
  {
    id: 6,
    name: 'Professional Camera',
    price: 899,
    originalPrice: 1099,
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.9,
    reviews: 234,
    category: 'Electronics',
    isNew: false,
    isFavorite: false,
  },
];

export default function ShopScreen() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [favorites, setFavorites] = useState(new Set([2, 5]));

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (productId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
    } else {
      newFavorites.add(productId);
    }
    setFavorites(newFavorites);
  };

  const renderCategory = ({ item }) => (
    <Pressable
      style={[
        styles.categoryChip,
        { backgroundColor: selectedCategory === item ? theme.primary : theme.surfaceSecondary },
        selectedCategory === item && styles.categoryChipActive
      ]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text style={[
        styles.categoryChipText,
        { color: selectedCategory === item ? '#ffffff' : theme.textSecondary },
        selectedCategory === item && styles.categoryChipTextActive
      ]}>
        {item}
      </Text>
    </Pressable>
  );

  const renderProduct = ({ item, index }) => {
    const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
    const isEven = index % 2 === 0;
    
    if (viewMode === 'list') {
      return (
        <View style={[styles.listProductCard, { backgroundColor: theme.card }]}>
          <Image source={{ uri: item.image }} style={styles.listProductImage} />
          <View style={styles.listProductInfo}>
            <View style={styles.listProductHeader}>
              <Text style={[styles.listProductName, { color: theme.text }]} numberOfLines={2}>
                {item.name}
              </Text>
              <Pressable
                style={styles.listFavoriteButton}
                onPress={() => toggleFavorite(item.id)}
              >
                <Ionicons
                  name={favorites.has(item.id) ? 'heart' : 'heart-outline'}
                  size={20}
                  color={favorites.has(item.id) ? theme.error : theme.textSecondary}
                />
              </Pressable>
            </View>
            <View style={styles.listRatingContainer}>
              <Ionicons name="star" size={14} color={theme.warning} />
              <Text style={[styles.listRating, { color: theme.textSecondary }]}>{item.rating}</Text>
              <Text style={[styles.listReviews, { color: theme.textMuted }]}>({item.reviews})</Text>
            </View>
            <View style={styles.listPriceContainer}>
              <Text style={[styles.listProductPrice, { color: theme.primary }]}>${item.price}</Text>
              <Text style={[styles.listOriginalPrice, { color: theme.textMuted }]}>${item.originalPrice}</Text>
              <Text style={[styles.listDiscount, { color: theme.error }]}>-{discount}%</Text>
            </View>
          </View>
        </View>
      );
    }

    return (
      <View style={[
        styles.gridProductCard,
        { backgroundColor: theme.card, marginRight: isEven ? 8 : 0, marginLeft: isEven ? 0 : 8 }
      ]}>
        <View style={styles.productImageContainer}>
          <Image source={{ uri: item.image }} style={styles.gridProductImage} />
          {item.isNew && (
            <View style={[styles.newBadge, { backgroundColor: theme.success }]}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
          {discount > 0 && (
            <View style={[styles.discountBadge, { backgroundColor: theme.error }]}>
              <Text style={styles.discountText}>-{discount}%</Text>
            </View>
          )}
          <Pressable
            style={[styles.gridFavoriteButton, { backgroundColor: theme.surface }]}
            onPress={() => toggleFavorite(item.id)}
          >
            <Ionicons
              name={favorites.has(item.id) ? 'heart' : 'heart-outline'}
              size={18}
              color={favorites.has(item.id) ? theme.error : theme.textSecondary}
            />
          </Pressable>
        </View>
        <View style={styles.gridProductInfo}>
          <Text style={[styles.gridProductName, { color: theme.text }]} numberOfLines={2}>
            {item.name}
          </Text>
          <View style={styles.gridRatingContainer}>
            <Ionicons name="star" size={12} color={theme.warning} />
            <Text style={[styles.gridRating, { color: theme.textSecondary }]}>{item.rating}</Text>
            <Text style={[styles.gridReviews, { color: theme.textMuted }]}>({item.reviews})</Text>
          </View>
          <View style={styles.gridPriceContainer}>
            <Text style={[styles.gridProductPrice, { color: theme.primary }]}>${item.price}</Text>
            <Text style={[styles.gridOriginalPrice, { color: theme.textMuted }]}>${item.originalPrice}</Text>
          </View>
        </View>
      </View>
    );
  };

  const styles = createStyles(theme);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Shop</Text>
        <View style={styles.headerActions}>
          <Pressable
            style={[styles.viewToggle, { backgroundColor: theme.surfaceSecondary }]}
            onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            <Ionicons
              name={viewMode === 'grid' ? 'list' : 'grid'}
              size={20}
              color={theme.text}
            />
          </Pressable>
          <Pressable style={[styles.headerButton, { backgroundColor: theme.surfaceSecondary }]}>
            <Ionicons name="filter-outline" size={20} color={theme.text} />
          </Pressable>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: theme.input }]}>
          <Ionicons name="search" size={20} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search products..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={theme.textMuted}
          />
          {searchText.length > 0 && (
            <Pressable onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={20} color={theme.textMuted} />
            </Pressable>
          )}
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Results Header */}
      <View style={styles.resultsHeader}>
        <Text style={[styles.resultsText, { color: theme.textSecondary }]}>
          {filteredProducts.length} products found
        </Text>
        <Pressable style={styles.sortButton}>
          <Text style={[styles.sortText, { color: theme.textSecondary }]}>Sort by</Text>
          <Ionicons name="chevron-down" size={16} color={theme.textSecondary} />
        </Pressable>
      </View>

      {/* Products */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode} // Force re-render when view mode changes
        contentContainerStyle={[
          styles.productsList,
          viewMode === 'grid' ? styles.gridProductsList : styles.listProductsList
        ]}
        showsVerticalScrollIndicator={false}
      />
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
    paddingBottom: 16,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  headerButton: {
    padding: 8,
    borderRadius: 8,
  },
  viewToggle: {
    padding: 8,
    borderRadius: 8,
  },
  searchContainer: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  categoriesContainer: {
    marginBottom: 16,
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  categoryChipActive: {
    // Applied via backgroundColor in render function
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  categoryChipTextActive: {
    // Applied via color in render function
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  resultsText: {
    fontSize: 16,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortText: {
    fontSize: 14,
    marginRight: 4,
  },
  productsList: {
    paddingHorizontal: 16,
  },
  gridProductsList: {
    // Grid specific styles
  },
  listProductsList: {
    paddingHorizontal: 24,
  },
  
  // Grid View Styles
  gridProductCard: {
    flex: 1,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  productImageContainer: {
    position: 'relative',
  },
  gridProductImage: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    resizeMode: 'cover',
  },
  newBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  newBadgeText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 40,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  gridFavoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    borderRadius: 16,
    padding: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  gridProductInfo: {
    padding: 12,
  },
  gridProductName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 18,
  },
  gridRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  gridRating: {
    fontSize: 12,
    marginLeft: 4,
  },
  gridReviews: {
    fontSize: 12,
    marginLeft: 4,
  },
  gridPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridProductPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  gridOriginalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
  },

  // List View Styles
  listProductCard: {
    flexDirection: 'row',
    borderRadius: 16,
    marginBottom: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  listProductImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  listProductInfo: {
    flex: 1,
    marginLeft: 16,
  },
  listProductHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  listProductName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 12,
    lineHeight: 20,
  },
  listFavoriteButton: {
    padding: 4,
  },
  listRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  listRating: {
    fontSize: 14,
    marginLeft: 4,
  },
  listReviews: {
    fontSize: 14,
    marginLeft: 4,
  },
  listPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listProductPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 12,
  },
  listOriginalPrice: {
    fontSize: 14,
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  listDiscount: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});