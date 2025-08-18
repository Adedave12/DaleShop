import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  Alert,
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './../../contexts/ThemeContext';
import { useCart } from './../../contexts/CartContext'; // Import your cart context
import { TextInput } from 'react-native';

export default function Cart() {
  const { theme } = useTheme();
  const {
    cartItems,
    getCartItemsWithDetails,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartItemsCount,
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  // Mock promo codes (you can move this to your context later)
  const promoCodes = {
    'SAVE10': { discount: 10, type: 'percentage' },
    'FLAT20': { discount: 20, type: 'fixed' },
    'WELCOME15': { discount: 15, type: 'percentage' },
  };

  // Get cart items with product details from context
  const cartItemsWithDetails = getCartItemsWithDetails();

  // Calculate totals
  const subtotal = cartItemsWithDetails.reduce((sum, item) => sum + item.total, 0);
  const shipping = subtotal > 100 ? 0 : 10; // Free shipping over $100
  const tax = subtotal * 0.08; // 8% tax
  
  let discount = 0;
  if (appliedPromo) {
    discount = appliedPromo.type === 'percentage' 
      ? (subtotal * appliedPromo.discount) / 100
      : appliedPromo.discount;
  }
  
  const total = subtotal + shipping + tax - discount;

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
    } else {
      const success = updateQuantity(productId, newQuantity);
      // The context already handles stock validation and alerts
    }
  };

  const handleRemoveItem = (productId) => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            removeFromCart(productId);
          }
        }
      ]
    );
  };

  const applyPromoCode = () => {
    const promo = promoCodes[promoCode.toUpperCase()];
    if (promo) {
      setAppliedPromo(promo);
      Alert.alert('Success', `Promo code applied! You saved ${promo.type === 'percentage' ? promo.discount + '%' : '$' + promo.discount}`);
    } else {
      Alert.alert('Invalid Code', 'Please enter a valid promo code');
    }
    setPromoCode('');
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const handleClearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => clearCart()
        }
      ]
    );
  };

  const proceedToCheckout = () => {
    if (cartItems.size === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before checking out');
      return;
    }
    Alert.alert('Checkout', 'Proceeding to checkout...');
  };

  const renderCartItem = ({ item }) => (
    <View style={{
      flexDirection: 'row',
      padding: 16,
      marginBottom: 12,
      borderRadius: 16,
      backgroundColor: theme.card,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    }}>
      <Image 
        source={{ uri: item.image }} 
        style={{
          width: 80,
          height: 80,
          borderRadius: 12,
        }}
      />
      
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
              color: theme.text,
              marginRight: 12,
            }}
            numberOfLines={2}
          >
            {item.name}
          </Text>
          <Pressable onPress={() => handleRemoveItem(item.id)}>
            <Ionicons name="trash-outline" size={20} color={theme.error} />
          </Pressable>
        </View>
        
        <Text style={{
          fontSize: 14,
          color: theme.textSecondary,
          marginBottom: 8,
        }}>
          {item.category}
        </Text>
        
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: theme.primary,
          }}>
            ${item.price}
          </Text>
          
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.surfaceSecondary,
            borderRadius: 8,
          }}>
            <Pressable
              style={{
                padding: 8,
                borderRadius: 8,
              }}
              onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}
            >
              <Ionicons name="remove" size={16} color={theme.text} />
            </Pressable>
            
            <Text style={{
              paddingHorizontal: 16,
              fontSize: 16,
              fontWeight: '600',
              color: theme.text,
            }}>
              {item.quantity}
            </Text>
            
            <Pressable
              style={{
                padding: 8,
                borderRadius: 8,
              }}
              onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}
            >
              <Ionicons name="add" size={16} color={theme.text} />
            </Pressable>
          </View>
        </View>
        
        <Text style={{
          fontSize: 14,
          fontWeight: '600',
          color: theme.textSecondary,
          textAlign: 'right',
          marginTop: 8,
        }}>
          Total: ${item.total.toFixed(2)}
        </Text>
      </View>
    </View>
  );

  const renderEmptyCart = () => (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    }}>
      <Ionicons 
        name="bag-outline" 
        size={80} 
        color={theme.textMuted} 
        style={{ marginBottom: 20 }}
      />
      <Text style={{
        fontSize: 24,
        fontWeight: 'bold',
        color: theme.text,
        marginBottom: 8,
      }}>
        Your cart is empty
      </Text>
      <Text style={{
        fontSize: 16,
        color: theme.textSecondary,
        textAlign: 'center',
        marginBottom: 24,
      }}>
        Looks like you haven't added any items to your cart yet
      </Text>
      <Pressable
        style={{
          backgroundColor: theme.primary,
          paddingHorizontal: 24,
          paddingVertical: 12,
          borderRadius: 12,
        }}
        onPress={() => {
          // Navigate to shop tab
          Alert.alert('Navigation', 'Navigate to Shop tab');
        }}
      >
        <Text style={{
          color: '#ffffff',
          fontSize: 16,
          fontWeight: '600',
        }}>
          Start Shopping
        </Text>
      </Pressable>
    </View>
  );

  if (cartItems.size === 0) {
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
        }}>
          <Text style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: theme.text,
          }}>
            Cart
          </Text>
        </View>
        
        {renderEmptyCart()}
      </View>
    );
  }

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
          Cart ({getCartItemsCount()})
        </Text>
        
        <Pressable onPress={handleClearCart}>
          <Text style={{
            fontSize: 16,
            color: theme.error,
            fontWeight: '600',
          }}>
            Clear All
          </Text>
        </Pressable>
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Cart Items */}
        <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
          <FlatList
            data={cartItemsWithDetails}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        </View>

        {/* Promo Code Section */}
        <View style={{
          margin: 24,
          padding: 16,
          borderRadius: 16,
          backgroundColor: theme.card,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: theme.text,
            marginBottom: 12,
          }}>
            Promo Code
          </Text>
          
          {appliedPromo ? (
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 12,
              backgroundColor: theme.success + '20',
              borderRadius: 8,
            }}>
              <Text style={{
                color: theme.success,
                fontWeight: '600',
              }}>
                Code Applied: {appliedPromo.type === 'percentage' ? appliedPromo.discount + '% off' : '$' + appliedPromo.discount + ' off'}
              </Text>
              <Pressable onPress={removePromoCode}>
                <Ionicons name="close" size={20} color={theme.success} />
              </Pressable>
            </View>
          ) : (
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <View style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: theme.input,
                borderRadius: 8,
                paddingHorizontal: 12,
                marginRight: 12,
              }}>
                <Ionicons name="pricetag-outline" size={20} color={theme.textMuted} />
                <TextInput
                  style={{
                    flex: 1,
                    marginLeft: 8,
                    paddingVertical: 12,
                    fontSize: 16,
                    color: theme.text,
                  }}
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChangeText={setPromoCode}
                  placeholderTextColor={theme.textMuted}
                />
              </View>
              <Pressable
                style={{
                  backgroundColor: theme.primary,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  borderRadius: 8,
                }}
                onPress={applyPromoCode}
              >
                <Text style={{
                  color: '#ffffff',
                  fontWeight: '600',
                }}>
                  Apply
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Order Summary */}
        <View style={{
          margin: 24,
          padding: 16,
          borderRadius: 16,
          backgroundColor: theme.card,
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: theme.text,
            marginBottom: 16,
          }}>
            Order Summary
          </Text>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ color: theme.textSecondary }}>Subtotal</Text>
            <Text style={{ color: theme.text, fontWeight: '600' }}>${subtotal.toFixed(2)}</Text>
          </View>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ color: theme.textSecondary }}>Shipping</Text>
            <Text style={{ color: theme.text, fontWeight: '600' }}>
              {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
            </Text>
          </View>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <Text style={{ color: theme.textSecondary }}>Tax</Text>
            <Text style={{ color: theme.text, fontWeight: '600' }}>${tax.toFixed(2)}</Text>
          </View>
          
          {discount > 0 && (
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}>
              <Text style={{ color: theme.success }}>Discount</Text>
              <Text style={{ color: theme.success, fontWeight: '600' }}>-${discount.toFixed(2)}</Text>
            </View>
          )}
          
          <View style={{
            height: 1,
            backgroundColor: theme.border,
            marginVertical: 12,
          }} />
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: theme.text,
            }}>
              Total
            </Text>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: theme.primary,
            }}>
              ${total.toFixed(2)}
            </Text>
          </View>
          
          {shipping > 0 && subtotal < 100 && (
            <Text style={{
              fontSize: 12,
              color: theme.textMuted,
              textAlign: 'center',
              marginBottom: 16,
            }}>
              Add ${(100 - subtotal).toFixed(2)} more for free shipping
            </Text>
          )}
          
          <Pressable
            style={{
              backgroundColor: theme.primary,
              paddingVertical: 16,
              borderRadius: 12,
              alignItems: 'center',
            }}
            onPress={proceedToCheckout}
          >
            <Text style={{
              color: '#ffffff',
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              Proceed to Checkout
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}