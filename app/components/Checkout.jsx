import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from './../../contexts/ThemeContext';

// Mock data
const mockCartItems = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    quantity: 2,
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    price: 199,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    quantity: 1,
  },
];

const mockAddresses = [
  {
    id: 1,
    type: 'Home',
    name: 'John Doe',
    address: '123 Main Street, Apt 4B',
    city: 'New York, NY 10001',
    phone: '+1 (555) 123-4567',
    isDefault: true,
  },
  {
    id: 2,
    type: 'Office',
    name: 'John Doe',
    address: '456 Business Ave, Suite 100',
    city: 'New York, NY 10002',
    phone: '+1 (555) 123-4567',
    isDefault: false,
  },
];

const mockPaymentMethods = [
  {
    id: 1,
    type: 'card',
    brand: 'Visa',
    last4: '4242',
    expiryMonth: '12',
    expiryYear: '26',
    isDefault: true,
  },
  {
    id: 2,
    type: 'card',
    brand: 'Mastercard',
    last4: '8888',
    expiryMonth: '08',
    expiryYear: '25',
    isDefault: false,
  },
];

export default function CheckoutScreen() {
  const { theme } = useTheme();
  const [cartItems] = useState(mockCartItems);
  const [selectedAddress, setSelectedAddress] = useState(mockAddresses[0]);
  const [selectedPayment, setSelectedPayment] = useState(mockPaymentMethods[0]);
  const [addresses] = useState(mockAddresses);
  const [paymentMethods] = useState(mockPaymentMethods);
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const styles = createStyles(theme);

  const handleAddressChange = () => {
    const addressOptions = addresses.map((address, index) => ({
      text: `${address.type} - ${address.address}`,
      onPress: () => setSelectedAddress(address),
    }));
    
    Alert.alert(
      'Select Address',
      'Choose your delivery address:',
      [
        ...addressOptions,
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handlePaymentChange = () => {
    const paymentOptions = paymentMethods.map((payment, index) => ({
      text: `${payment.brand} •••• ${payment.last4}`,
      onPress: () => setSelectedPayment(payment),
    }));
    
    Alert.alert(
      'Select Payment Method',
      'Choose your payment method:',
      [
        ...paymentOptions,
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      Alert.alert(
        'Order Placed!',
        'Your order has been successfully placed. You will receive a confirmation email shortly.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/(tabs)/orders'),
          },
        ]
      );
    }, 2000);
  };

  const AddressModal = () => (
    <Modal
      visible={showAddressModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Select Address</Text>
          <Pressable onPress={() => setShowAddressModal(false)}>
            <Ionicons name="close" size={24} color={theme.text} />
          </Pressable>
        </View>
        
        <ScrollView style={styles.modalContent}>
          {mockAddresses.map((address) => (
            <Pressable
              key={address.id}
              style={[
                styles.addressOption,
                selectedAddress.id === address.id && styles.selectedOption
              ]}
              onPress={() => {
                setSelectedAddress(address);
                setShowAddressModal(false);
              }}
            >
              <View style={styles.addressHeader}>
                <View style={styles.addressTypeContainer}>
                  <Ionicons 
                    name={address.type === 'Home' ? 'home' : 'business'} 
                    size={16} 
                    color={theme.primary} 
                  />
                  <Text style={styles.addressType}>{address.type}</Text>
                  {address.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>Default</Text>
                    </View>
                  )}
                </View>
                {selectedAddress.id === address.id && (
                  <Ionicons name="checkmark-circle" size={20} color={theme.success} />
                )}
              </View>
              <Text style={styles.addressName}>{address.name}</Text>
              <Text style={styles.addressText}>{address.address}</Text>
              <Text style={styles.addressText}>{address.city}</Text>
              <Text style={styles.addressPhone}>{address.phone}</Text>
            </Pressable>
          ))}
          
          <Pressable style={styles.addNewButton}>
            <Ionicons name="add" size={20} color={theme.primary} />
            <Text style={styles.addNewText}>Add New Address</Text>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  );

  const PaymentModal = () => (
    <Modal
      visible={showPaymentModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
        <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Select Payment Method</Text>
          <Pressable onPress={() => setShowPaymentModal(false)}>
            <Ionicons name="close" size={24} color={theme.text} />
          </Pressable>
        </View>
        
        <ScrollView style={styles.modalContent}>
          {mockPaymentMethods.map((payment) => (
            <Pressable
              key={payment.id}
              style={[
                styles.paymentOption,
                selectedPayment.id === payment.id && styles.selectedOption
              ]}
              onPress={() => {
                setSelectedPayment(payment);
                setShowPaymentModal(false);
              }}
            >
              <View style={styles.paymentHeader}>
                <View style={styles.paymentInfo}>
                  <View style={styles.cardIcon}>
                    <Ionicons 
                      name="card" 
                      size={20} 
                      color={theme.primary} 
                    />
                  </View>
                  <View>
                    <Text style={styles.paymentBrand}>{payment.brand} •••• {payment.last4}</Text>
                    <Text style={styles.paymentExpiry}>Expires {payment.expiryMonth}/{payment.expiryYear}</Text>
                  </View>
                </View>
                {selectedPayment.id === payment.id && (
                  <Ionicons name="checkmark-circle" size={20} color={theme.success} />
                )}
              </View>
            </Pressable>
          ))}
          
          <Pressable style={styles.addNewButton}>
            <Ionicons name="add" size={20} color={theme.primary} />
            <Text style={styles.addNewText}>Add New Card</Text>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Order Items */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          <View style={styles.sectionContent}>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.orderItem}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
                </View>
                <Text style={styles.itemPrice}>${item.price}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            <Pressable 
              style={styles.changeButton}
              onPress={handleAddressChange}
            >
              <Text style={styles.changeButtonText}>Change</Text>
            </Pressable>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.addressCard}>
              <View style={styles.addressCardHeader}>
                <View style={styles.addressTypeContainer}>
                  <Ionicons 
                    name={selectedAddress.type === 'Home' ? 'home' : 'business'} 
                    size={16} 
                    color={theme.primary} 
                  />
                  <Text style={styles.addressType}>{selectedAddress.type}</Text>
                  {selectedAddress.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>Default</Text>
                    </View>
                  )}
                </View>
              </View>
              <Text style={styles.addressName}>{selectedAddress.name}</Text>
              <Text style={styles.addressText}>{selectedAddress.address}</Text>
              <Text style={styles.addressText}>{selectedAddress.city}</Text>
              <Text style={styles.addressPhone}>{selectedAddress.phone}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Payment Method</Text>
            <Pressable 
              style={styles.changeButton}
              onPress={handlePaymentChange}
            >
              <Text style={styles.changeButtonText}>Change</Text>
            </Pressable>
          </View>
          <View style={styles.sectionContent}>
            <View style={styles.paymentCard}>
              <View style={styles.paymentInfo}>
                <View style={styles.cardIcon}>
                  <Ionicons name="card" size={20} color={theme.primary} />
                </View>
                <View>
                  <Text style={styles.paymentBrand}>
                    {selectedPayment.brand} •••• {selectedPayment.last4}
                  </Text>
                  <Text style={styles.paymentExpiry}>
                    Expires {selectedPayment.expiryMonth}/{selectedPayment.expiryYear}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Delivery Notes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Notes (Optional)</Text>
          <View style={styles.sectionContent}>
            <TextInput
              style={styles.notesInput}
              placeholder="Add delivery instructions..."
              placeholderTextColor={theme.textMuted}
              value={deliveryNotes}
              onChangeText={setDeliveryNotes}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.sectionContent}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={styles.summaryValue}>${shipping.toFixed(2)}</Text>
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
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Place Order Button */}
      <View style={styles.bottomContainer}>
        <View style={styles.orderTotal}>
          <Text style={styles.orderTotalLabel}>Total</Text>
          <Text style={styles.orderTotalValue}>${total.toFixed(2)}</Text>
        </View>
        <Pressable
          style={[styles.placeOrderButton, isProcessing && styles.processingButton]}
          onPress={handlePlaceOrder}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <Text style={styles.placeOrderButtonText}>Processing...</Text>
          ) : (
            <>
              <Text style={styles.placeOrderButtonText}>Place Order</Text>
              <Ionicons name="arrow-forward" size={20} color="#ffffff" />
            </>
          )}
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
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: theme.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  sectionContent: {
    backgroundColor: theme.card,
    marginHorizontal: 24,
    borderRadius: 16,
    padding: 16,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  changeButton: {
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  changeButtonText: {
    fontSize: 14,
    color: theme.primary,
    fontWeight: '600',
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: theme.surfaceSecondary,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 4,
  },
  itemQuantity: {
    fontSize: 12,
    color: theme.textSecondary,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.primary,
  },
  addressCard: {
    padding: 4,
  },
  addressCardHeader: {
    marginBottom: 8,
  },
  addressTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressType: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.text,
    marginLeft: 6,
  },
  defaultBadge: {
    backgroundColor: theme.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  defaultBadgeText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
  },
  addressName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 2,
  },
  addressPhone: {
    fontSize: 14,
    color: theme.textMuted,
    marginTop: 4,
  },
  paymentCard: {
    padding: 4,
  },
  paymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentBrand: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.text,
    marginBottom: 4,
  },
  paymentExpiry: {
    fontSize: 14,
    color: theme.textSecondary,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: theme.text,
    backgroundColor: theme.input,
    minHeight: 80,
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
  summaryDivider: {
    height: 1,
    backgroundColor: theme.border,
    marginVertical: 12,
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
  bottomSpacing: {
    height: 100,
  },
  bottomContainer: {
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
  orderTotal: {
    marginRight: 16,
  },
  orderTotalLabel: {
    fontSize: 14,
    color: theme.textSecondary,
  },
  orderTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.text,
  },
  placeOrderButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  processingButton: {
    opacity: 0.7,
  },
  placeOrderButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.text,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  addressOption: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  paymentOption: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  selectedOption: {
    borderColor: theme.primary,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: theme.border,
    borderStyle: 'dashed',
  },
  addNewText: {
    fontSize: 16,
    color: theme.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
});