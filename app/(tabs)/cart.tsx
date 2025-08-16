import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from './../../contexts/ThemeContext';

// Mock cart data
const initialCartItems = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 299,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    quantity: 2,
    color: 'Black',
    size: 'Standard',
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    price: 199,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    quantity: 1,
    color: 'Space Gray',
    size: '42mm',
  },
  {
    id: 3,
    name: 'Premium Running Shoes',
    price: 89,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    quantity: 1,
    color: 'White/Blue',
    size: '10.5',
  },
];

export default function CartScreen() {
  const { theme, isDarkMode } = useTheme();
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const updateQuantity = (id, increment) => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + increment);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => setCartItems(items => items.filter(item => item.id !== id))
        },
      ]
    );
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'save10') {
      setIsPromoApplied(true);
      Alert.alert('Success!', 'Promo code applied successfully!');
    } else {
      Alert.alert('Invalid Code', 'Please enter a valid promo code.');
    }
  };

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const savings = cartItems.reduce((sum, item) => sum + ((item.originalPrice - item.price) * item.quantity), 0);
  const promoDiscount = isPromoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = (subtotal - promoDiscount) * 0.08;
  const total = subtotal - promoDiscount + shipping + tax;

  const styles = createStyles(theme);

  const renderCartItem = (item) => (
    <View key={item.id} style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={2}>
          {item.name}
        </Text>
        
        <View style={styles.itemVariants}>
          <Text style={styles.variantText}>Color: {item.color}</Text>
          <Text style={styles.variantText}>Size: {item.size}</Text>
        </View>
        
        <View style={styles.priceContainer}>
          <Text style={styles.itemPrice}>${item.price}</Text>
          {item.originalPrice > item.price && (
            <Text style={styles.originalPrice}>${item.originalPrice}</Text>
          )}
        </View>
      </View>
      
      <View style={styles.itemActions}>
        <Pressable
          style={styles.removeButton}
          onPress={() => removeItem(item.id)}
        >
          <Ionicons name="trash-outline" size={18} color={theme.error} />
        </Pressable>
        
        <View style={styles.quantityContainer}>
          <Pressable
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, -1)}
          >
            <Ionicons name="remove" size={16} color={theme.textSecondary} />
          </Pressable>
          
          <Text style={styles.quantityText}>{item.quantity}</Text>
          
          <Pressable
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.id, 1)}
          >
            <Ionicons name="add" size={16} color={theme.textSecondary} />
          </Pressable>
        </View>
      </View>
    </View>
  );

  if (cartItems.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <StatusBar style={theme.statusBarStyle} />
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Shopping Cart</Text>
        </View>
        
        <View style={styles.emptyCart}>
          <Ionicons name="bag-outline" size={80} color={theme.disabled} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add some products to get started
          </Text>
          <Pressable
            style={styles.shopButton}
            onPress={() => router.push('/shop')}
          >
            <Text style={styles.shopButtonText}>Start Shopping</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <Text style={styles.itemCount}>
          {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        <View style={styles.cartItems}>
          {cartItems.map(renderCartItem)}
        </View>

        {/* Promo Code */}
        <View style={styles.promoSection}>
          <Text style={styles.promoTitle}>Promo Code</Text>
          <View style={styles.promoContainer}>
            <View style={styles.promoInputContainer}>
              <Ionicons name="pricetag-outline" size={20} color={theme.textMuted} />
              <Text
                style={styles.promoInput}
                onPress={() => {
                  // In a real app, you'd have a proper TextInput here
                  Alert.prompt(
                    'Enter Promo Code',
                    'Try "SAVE10" for 10% off',
                    (text) => {
                      if (text) {
                        setPromoCode(text);
                        if (text.toLowerCase() === 'save10') {
                          setIsPromoApplied(true);
                        }
                      }
                    }
                  );
                }}
              >
                {promoCode || 'Enter promo code'}
              </Text>
            </View>
            <Pressable
              style={[styles.applyButton, isPromoApplied && styles.appliedButton]}
              onPress={applyPromoCode}
              disabled={isPromoApplied}
            >
              <Text style={[styles.applyButtonText, isPromoApplied && styles.appliedButtonText]}>
                {isPromoApplied ? 'Applied' : 'Apply'}
              </Text>
            </Pressable>
          </View>
          {isPromoApplied && (
            <View style={styles.promoSuccess}>
              <Ionicons name="checkmark-circle" size={16} color={theme.success} />
              <Text style={styles.promoSuccessText}>10% discount applied!</Text>
            </View>
          )}
        </View>

        {/* Order Summary */}
        <View style={styles.summarySection}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>
          
          {savings > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.savingsLabel}>You save</Text>
              <Text style={styles.savingsValue}>-${savings.toFixed(2)}</Text>
            </View>
          )}
          
          {isPromoApplied && (
            <View style={styles.summaryRow}>
              <Text style={styles.promoLabel}>Promo discount (10%)</Text>
              <Text style={styles.promoValue}>-${promoDiscount.toFixed(2)}</Text>
            </View>
          )}
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={[styles.summaryValue, shipping === 0 && styles.freeShipping]}>
              {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryDivider} />
          
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
        </View>

        {/* Free Shipping Banner */}
        {subtotal < 100 && (
          <View style={styles.shippingBanner}>
            <Ionicons name="information-circle" size={20} color={theme.primary} />
            <Text style={styles.shippingBannerText}>
              Add ${(100 - subtotal).toFixed(2)} more for FREE shipping!
            </Text>
          </View>
        )}

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.checkoutContainer}>
        <View style={styles.checkoutSummary}>
          <Text style={styles.checkoutTotal}>${total.toFixed(2)}</Text>
          <Text style={styles.checkoutItems}>
            {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
          </Text>
        </View>
<Pressable
  style={styles.checkoutButton}
  onPress={() => router.push('/')} // Navigate to checkout
>
  <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
  <Ionicons name="arrow-forward" size={20} color="#ffffff" />
</Pressable>
      </View>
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
    backgroundColor: theme.surface,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.text,
  },
  itemCount: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  content: {
    flex: 1,
  },
  cartItems: {
    paddingHorizontal: 24,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    resizeMode: 'cover',
    backgroundColor: theme.surfaceSecondary,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 16,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 6,
    lineHeight: 20,
  },
  itemVariants: {
    flexDirection: 'row',
    marginBottom: 8,
    gap: 12,
  },
  variantText: {
    fontSize: 12,
    color: theme.textSecondary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.primary,
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: theme.textMuted,
    textDecorationLine: 'line-through',
  },
  itemActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  removeButton: {
    padding: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.input,
    borderRadius: 8,
    paddingHorizontal: 4,
  },
  quantityButton: {
    padding: 8,
  },
  quantityText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.text,
    minWidth: 30,
    textAlign: 'center',
  },
  promoSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 12,
  },
  promoContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  promoInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.input,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  promoInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: theme.textMuted,
  },
  applyButton: {
    backgroundColor: theme.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
  },
  appliedButton: {
    backgroundColor: theme.success,
  },
  applyButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  appliedButtonText: {
    color: '#ffffff',
  },
  promoSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  promoSuccessText: {
    fontSize: 14,
    color: theme.success,
    marginLeft: 6,
    fontWeight: '500',
  },
  summarySection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  summaryValue: {
    fontSize: 16,
    color: theme.text,
    fontWeight: '500',
  },
  savingsLabel: {
    fontSize: 16,
    color: theme.success,
  },
  savingsValue: {
    fontSize: 16,
    color: theme.success,
    fontWeight: '600',
  },
  promoLabel: {
    fontSize: 16,
    color: theme.accent,
  },
  promoValue: {
    fontSize: 16,
    color: theme.accent,
    fontWeight: '600',
  },
  freeShipping: {
    color: theme.success,
    fontWeight: '600',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: theme.border,
    marginVertical: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.primary,
  },
  shippingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.isDarkMode ? theme.surfaceSecondary : '#EFF6FF',
    borderLeftWidth: 4,
    borderLeftColor: theme.primary,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 24,
    borderRadius: 8,
    marginBottom: 24,
  },
  shippingBannerText: {
    fontSize: 14,
    color: theme.primary,
    marginLeft: 8,
    fontWeight: '500',
  },
  bottomSpacing: {
    height: 100,
  },
  checkoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: theme.surface,
    borderTopWidth: 1,
    borderTopColor: theme.border,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  checkoutSummary: {
    marginRight: 16,
  },
  checkoutTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
  },
  checkoutItems: {
    fontSize: 12,
    color: theme.textSecondary,
  },
  checkoutButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  checkoutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyCart: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.text,
    marginTop: 24,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: theme.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  shopButton: {
    backgroundColor: theme.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },
  shopButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});