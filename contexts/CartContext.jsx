import React, { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';

// Mock products data (should match your shop data)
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

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(new Map());
  const [favorites, setFavorites] = useState(new Set([2, 5]));

  // Get product by ID
  const getProduct = (productId) => {
    return products.find(product => product.id === productId);
  };

  // Get cart items with product details
  const getCartItemsWithDetails = () => {
    const items = [];
    cartItems.forEach((quantity, productId) => {
      const product = getProduct(productId);
      if (product) {
        items.push({
          ...product,
          quantity,
          total: product.price * quantity,
        });
      }
    });
    return items;
  };

  // Add item to cart
  const addToCart = (product) => {
    const newCart = new Map(cartItems);
    const currentQuantity = newCart.get(product.id) || 0;
    
    if (currentQuantity < product.stock) {
      newCart.set(product.id, currentQuantity + 1);
      setCartItems(newCart);
      Alert.alert('Success', `${product.name} added to cart!`);
      return true;
    } else {
      Alert.alert('Out of Stock', `Sorry, only ${product.stock} items available.`);
      return false;
    }
  };

  // Update quantity
  const updateQuantity = (productId, newQuantity) => {
    const newCart = new Map(cartItems);
    
    if (newQuantity <= 0) {
      newCart.delete(productId);
    } else {
      const product = getProduct(productId);
      if (product && newQuantity <= product.stock) {
        newCart.set(productId, newQuantity);
      } else {
        Alert.alert('Stock Limit', `Only ${product?.stock} items available`);
        return false;
      }
    }
    
    setCartItems(newCart);
    return true;
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    const newCart = new Map(cartItems);
    newCart.delete(productId);
    setCartItems(newCart);
  };

  // Clear cart
  const clearCart = () => {
    setCartItems(new Map());
  };

  // Get cart quantity for a product
  const getCartQuantity = (productId) => {
    return cartItems.get(productId) || 0;
  };

  // Get total cart items count
  const getCartItemsCount = () => {
    let count = 0;
    cartItems.forEach(quantity => {
      count += quantity;
    });
    return count;
  };

  // Toggle favorite
  const toggleFavorite = (productId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
    } else {
      newFavorites.add(productId);
    }
    setFavorites(newFavorites);
  };

  // Calculate totals
  const getCartTotals = () => {
    const items = getCartItemsWithDetails();
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.08;
    
    return {
      subtotal,
      shipping,
      tax,
      total: subtotal + shipping + tax,
      itemsCount: items.length,
    };
  };

  const value = {
    cartItems,
    favorites,
    products,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartQuantity,
    getCartItemsCount,
    getCartItemsWithDetails,
    getCartTotals,
    toggleFavorite,
    getProduct,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};