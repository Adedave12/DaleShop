import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  TextInput,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './../../contexts/ThemeContext';
import { useCart } from './../../contexts/CartContext';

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
    stock: 15,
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
    stock: 8,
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
    stock: 25,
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
    stock: 5,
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
    stock: 12,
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
    stock: 3,
  },
  {
    id: 7,
    name: 'Designer Sunglasses',
    price: 149,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.2,
    reviews: 92,
    category: 'Fashion',
    isNew: false,
    stock: 18,
  },
  {
    id: 8,
    name: 'Yoga Mat Premium',
    price: 45,
    originalPrice: 65,
    image: 'https://images.unsplash.com/photo-1506629905851-f4bc7bd0913e?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.6,
    reviews: 154,
    category: 'Sports',
    isNew: true,
    stock: 30,
  },
  {
    id: 9,
    name: 'Organic Face Cream',
    price: 39,
    originalPrice: 55,
    image: 'https://images.unsplash.com/photo-1570554886111-e80fcca6a029?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.7,
    reviews: 203,
    category: 'Beauty',
    isNew: false,
    stock: 22,
  },
  {
    id: 10,
    name: 'Bestseller Novel Collection',
    price: 25,
    originalPrice: 35,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.4,
    reviews: 87,
    category: 'Books',
    isNew: false,
    stock: 40,
  },
  {
    id: 11,
    name: 'Minimalist Desk Chair',
    price: 189,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.5,
    reviews: 76,
    category: 'Home',
    isNew: true,
    stock: 7,
  },
  {
    id: 12,
    name: 'Wireless Gaming Mouse',
    price: 79,
    originalPrice: 99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.3,
    reviews: 145,
    category: 'Electronics',
    isNew: false,
    stock: 20,
  },
  {
    id: 13,
    name: 'Cotton Summer Dress',
    price: 69,
    originalPrice: 89,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.1,
    reviews: 63,
    category: 'Fashion',
    isNew: false,
    stock: 14,
  },
  {
    id: 14,
    name: 'Tennis Racket Pro',
    price: 129,
    originalPrice: 159,
    image: 'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc54?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.8,
    reviews: 112,
    category: 'Sports',
    isNew: true,
    stock: 9,
  },
  {
    id: 15,
    name: 'Luxury Perfume Set',
    price: 89,
    originalPrice: 119,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.6,
    reviews: 198,
    category: 'Beauty',
    isNew: false,
    stock: 16,
  },
  {
    id: 16,
    name: 'Programming Books Bundle',
    price: 49,
    originalPrice: 79,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.9,
    reviews: 267,
    category: 'Books',
    isNew: true,
    stock: 35,
  },
  {
    id: 17,
    name: 'Smart LED Strip Lights',
    price: 35,
    originalPrice: 49,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.4,
    reviews: 89,
    category: 'Home',
    isNew: false,
    stock: 28,
  },
  {
    id: 18,
    name: 'Smartphone Case Leather',
    price: 29,
    originalPrice: 39,
    image: 'https://images.unsplash.com/photo-1596558450255-7c0b7be9d56a?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    rating: 4.2,
    reviews: 156,
    category: 'Electronics',
    isNew: false,
    stock: 45,
  },
];

export default function ShopScreen() {
  const { theme } = useTheme();
  const { 
    products, 
    addToCart, 
    getCartQuantity, 
    favorites, 
    toggleFavorite 
  } = useCart();
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Filter products based on category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderCategory = ({ item }) => {
    const isSelected = selectedCategory === item;
    return (
      <Pressable
        style={[
          {
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 20,
            marginHorizontal: 4,
            backgroundColor: isSelected ? theme.primary : theme.surfaceSecondary,
          }
        ]}
        onPress={() => setSelectedCategory(item)}
      >
        <Text style={{
          fontSize: 14,
          fontWeight: '500',
          color: isSelected ? '#ffffff' : theme.textSecondary,
        }}>
          {item}
        </Text>
      </Pressable>
    );
  };

  const renderProduct = ({ item, index }) => {
    const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
    const isEven = index % 2 === 0;
    const cartQuantity = getCartQuantity(item.id);
    
    if (viewMode === 'list') {
      return (
        <View style={{
          flexDirection: 'row',
          padding: 16,
          marginBottom: 16,
          borderRadius: 16,
          backgroundColor: theme.card,
          shadowColor: theme.shadow,
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 4,
        }}>
          <Image source={{ uri: item.image }} style={{
            width: 80,
            height: 80,
            borderRadius: 12,
          }} />
          <View style={{ flex: 1, marginLeft: 16 }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 8,
            }}>
              <Text 
                style={{
                  flex: 1,
                  fontSize: 16,
                  fontWeight: '600',
                  marginRight: 12,
                  color: theme.text,
                }}
                numberOfLines={2}
              >
                {item.name}
              </Text>
              <Pressable
                style={{ padding: 4 }}
                onPress={() => toggleFavorite(item.id)}
              >
                <Ionicons
                  name={favorites.has(item.id) ? 'heart' : 'heart-outline'}
                  size={20}
                  color={favorites.has(item.id) ? theme.error : theme.textSecondary}
                />
              </Pressable>
            </View>
            
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 8,
            }}>
              <Ionicons name="star" size={14} color={theme.warning} />
              <Text style={{
                fontSize: 14,
                marginLeft: 4,
                color: theme.textSecondary,
              }}>
                {item.rating}
              </Text>
              <Text style={{
                fontSize: 14,
                marginLeft: 4,
                color: theme.textMuted,
              }}>
                ({item.reviews})
              </Text>
            </View>
            
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: theme.primary,
                  marginRight: 12,
                }}>
                  ${item.price}
                </Text>
                <Text style={{
                  fontSize: 14,
                  textDecorationLine: 'line-through',
                  color: theme.textMuted,
                  marginRight: 8,
                }}>
                  ${item.originalPrice}
                </Text>
                <Text style={{
                  fontSize: 12,
                  fontWeight: 'bold',
                  color: theme.error,
                }}>
                  -{discount}%
                </Text>
              </View>
              
              <Pressable
                style={{
                  backgroundColor: theme.primary,
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 8,
                }}
                onPress={() => addToCart(item)}
              >
                <Text style={{
                  color: '#ffffff',
                  fontSize: 12,
                  fontWeight: '500',
                }}>
                  Add {cartQuantity > 0 && `(${cartQuantity})`}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      );
    }

    return (
      <View style={{
        flex: 1,
        borderRadius: 16,
        marginBottom: 16,
        marginRight: isEven ? 8 : 0,
        marginLeft: isEven ? 0 : 8,
        backgroundColor: theme.card,
        shadowColor: theme.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}>
        <View style={{ position: 'relative' }}>
          <Image source={{ uri: item.image }} style={{
            width: '100%',
            height: 144,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          }} />
          {item.isNew && (
            <View style={{
              position: 'absolute',
              top: 8,
              left: 8,
              backgroundColor: theme.success,
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 8,
            }}>
              <Text style={{
                color: '#ffffff',
                fontSize: 10,
                fontWeight: 'bold',
              }}>
                NEW
              </Text>
            </View>
          )}
          {discount > 0 && (
            <View style={{
              position: 'absolute',
              top: 8,
              right: 40,
              backgroundColor: theme.error,
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 8,
            }}>
              <Text style={{
                color: '#ffffff',
                fontSize: 10,
                fontWeight: 'bold',
              }}>
                -{discount}%
              </Text>
            </View>
          )}
          <Pressable
            style={{
              position: 'absolute',
              top: 8,
              right: 8,
              padding: 8,
              borderRadius: 16,
              backgroundColor: theme.surface,
              shadowColor: theme.shadow,
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 2,
              elevation: 2,
            }}
            onPress={() => toggleFavorite(item.id)}
          >
            <Ionicons
              name={favorites.has(item.id) ? 'heart' : 'heart-outline'}
              size={16}
              color={favorites.has(item.id) ? theme.error : theme.textSecondary}
            />
          </Pressable>
        </View>
        
        <View style={{ padding: 12 }}>
          <Text 
            style={{
              fontSize: 14,
              fontWeight: '600',
              marginBottom: 8,
              color: theme.text,
            }}
            numberOfLines={2}
          >
            {item.name}
          </Text>
          
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 8,
          }}>
            <Ionicons name="star" size={12} color={theme.warning} />
            <Text style={{
              fontSize: 12,
              marginLeft: 4,
              color: theme.textSecondary,
            }}>
              {item.rating}
            </Text>
            <Text style={{
              fontSize: 12,
              marginLeft: 4,
              color: theme.textMuted,
            }}>
              ({item.reviews})
            </Text>
          </View>
          
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: theme.primary,
                marginRight: 8,
              }}>
                ${item.price}
              </Text>
              <Text style={{
                fontSize: 12,
                textDecorationLine: 'line-through',
                color: theme.textMuted,
              }}>
                ${item.originalPrice}
              </Text>
            </View>
          </View>
          
          <Pressable
            style={{
              backgroundColor: theme.primary,
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 8,
            }}
            onPress={() => addToCart(item)}
          >
            <Text style={{
              color: '#ffffff',
              fontSize: 12,
              fontWeight: '500',
              textAlign: 'center',
            }}>
              Add to Cart {cartQuantity > 0 && `(${cartQuantity})`}
            </Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 16,
        backgroundColor: theme.surface,
        shadowColor: theme.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}>
        <Text style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: theme.text,
        }}>
          Shop
        </Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Pressable
            style={{
              padding: 8,
              borderRadius: 8,
              backgroundColor: theme.surfaceSecondary,
            }}
            onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            <Ionicons
              name={viewMode === 'grid' ? 'list' : 'grid'}
              size={20}
              color={theme.text}
            />
          </Pressable>
          <Pressable style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: theme.surfaceSecondary,
          }}>
            <Ionicons 
              name="filter-outline" 
              size={20} 
              color={theme.text} 
            />
          </Pressable>
        </View>
      </View>

      {/* Search Bar */}
      <View style={{ paddingHorizontal: 24, marginBottom: 16 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderRadius: 12,
          backgroundColor: theme.input,
        }}>
          <Ionicons name="search" size={20} color={theme.textMuted} />
          <TextInput
            style={{
              flex: 1,
              marginLeft: 12,
              fontSize: 16,
              color: theme.text,
            }}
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
      <View style={{ marginBottom: 16 }}>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        />
      </View>

      {/* Results Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 16,
      }}>
        <Text style={{
          fontSize: 16,
          color: theme.textSecondary,
        }}>
          {filteredProducts.length} products found
        </Text>
        <Pressable style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{
            fontSize: 14,
            marginRight: 4,
            color: theme.textSecondary,
          }}>
            Sort by
          </Text>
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
        contentContainerStyle={{
          paddingHorizontal: viewMode === 'grid' ? 16 : 24,
          paddingBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}