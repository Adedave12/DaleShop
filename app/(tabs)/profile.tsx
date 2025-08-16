import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from './../../contexts/ThemeContext';

export default function ProfileScreen() {
  const { theme, isDarkMode, toggleDarkMode } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    memberSince: '2023',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80',
    orders: 24,
    reviews: 18,
    wishlist: 32,
  };

  const orderStats = [
    { label: 'Orders', value: user.orders, icon: 'bag-outline', color: theme.primary },
    { label: 'Reviews', value: user.reviews, icon: 'star-outline', color: theme.accent },
    { label: 'Wishlist', value: user.wishlist, icon: 'heart-outline', color: theme.error },
  ];

  const menuItems = [
    {
      section: 'Account',
      items: [
        { icon: 'person-outline', title: 'Edit Profile', subtitle: 'Name, email, phone' },
        { icon: 'location-outline', title: 'Addresses', subtitle: 'Saved addresses' },
        { icon: 'card-outline', title: 'Payment Methods', subtitle: 'Credit cards, PayPal' },
      ],
    },
    {
      section: 'Orders & Shopping',
      items: [
        { icon: 'bag-outline', title: 'My Orders', subtitle: 'Track and manage orders' },
        { icon: 'heart-outline', title: 'Wishlist', subtitle: `${user.wishlist} items saved` },
        { icon: 'time-outline', title: 'Recently Viewed', subtitle: 'Your browsing history' },
        { icon: 'refresh-outline', title: 'Returns & Refunds', subtitle: 'Return policy & status' },
      ],
    },
    {
      section: 'Support',
      items: [
        { icon: 'help-circle-outline', title: 'Help Center', subtitle: 'FAQs and support' },
        { icon: 'chatbubble-outline', title: 'Contact Us', subtitle: '24/7 customer support' },
        { icon: 'star-outline', title: 'Rate App', subtitle: 'Share your feedback' },
      ],
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out of your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            router.replace('/(auth)/login');
          },
        },
      ]
    );
  };

  const renderMenuItem = (item, index) => (
    <Pressable key={index} style={[styles.menuItem, { borderBottomColor: theme.borderLight }]}>
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuItemIcon, { backgroundColor: theme.surfaceSecondary }]}>
          <Ionicons name={item.icon} size={20} color={theme.secondary} />
        </View>
        <View style={styles.menuItemText}>
          <Text style={[styles.menuItemTitle, { color: theme.text }]}>{item.title}</Text>
          <Text style={[styles.menuItemSubtitle, { color: theme.textSecondary }]}>{item.subtitle}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
    </Pressable>
  );

  const styles = createStyles(theme);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar style={theme.statusBarStyle} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.surface }]}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Profile</Text>
        <Pressable style={[styles.settingsButton, { backgroundColor: theme.surfaceSecondary }]}>
          <Ionicons name="settings-outline" size={24} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Info Card */}
        <View style={[styles.userCard, { backgroundColor: theme.card }]}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: theme.text }]}>{user.name}</Text>
            <Text style={[styles.userEmail, { color: theme.textSecondary }]}>{user.email}</Text>
            <Text style={[styles.memberSince, { color: theme.textMuted }]}>Member since {user.memberSince}</Text>
          </View>
          <Pressable style={styles.editButton}>
            <Ionicons name="create-outline" size={20} color={theme.primary} />
          </Pressable>
        </View>

        {/* Stats */}
        <View style={[styles.statsContainer, { backgroundColor: theme.card }]}>
          {orderStats.map((stat, index) => (
            <Pressable key={index} style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                <Ionicons name={stat.icon} size={24} color={stat.color} />
              </View>
              <Text style={[styles.statValue, { color: theme.text }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>{stat.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={[styles.quickActions, { backgroundColor: theme.card }]}>
          <Pressable style={styles.actionButton}>
            <Ionicons name="bag-outline" size={24} color={theme.primary} />
            <Text style={[styles.actionText, { color: theme.text }]}>My Orders</Text>
          </Pressable>
          <Pressable style={styles.actionButton}>
            <Ionicons name="heart-outline" size={24} color={theme.error} />
            <Text style={[styles.actionText, { color: theme.text }]}>Wishlist</Text>
          </Pressable>
          <Pressable style={styles.actionButton}>
            <Ionicons name="card-outline" size={24} color={theme.success} />
            <Text style={[styles.actionText, { color: theme.text }]}>Payment</Text>
          </Pressable>
          <Pressable style={styles.actionButton}>
            <Ionicons name="help-circle-outline" size={24} color={theme.accent} />
            <Text style={[styles.actionText, { color: theme.text }]}>Support</Text>
          </Pressable>
        </View>

        {/* Menu Sections */}
        {menuItems.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.menuSection}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>{section.section}</Text>
            <View style={[styles.menuGroup, { backgroundColor: theme.card }]}>
              {section.items.map((item, itemIndex) => renderMenuItem(item, itemIndex))}
            </View>
          </View>
        ))}

        {/* Settings */}
        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Preferences</Text>
          <View style={[styles.menuGroup, { backgroundColor: theme.card }]}>
            <View style={[styles.settingItem, { borderBottomColor: theme.borderLight }]}>
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuItemIcon, { backgroundColor: theme.surfaceSecondary }]}>
                  <Ionicons name="notifications-outline" size={20} color={theme.secondary} />
                </View>
                <View style={styles.menuItemText}>
                  <Text style={[styles.menuItemTitle, { color: theme.text }]}>Push Notifications</Text>
                  <Text style={[styles.menuItemSubtitle, { color: theme.textSecondary }]}>Order updates & promotions</Text>
                </View>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor="#ffffff"
              />
            </View>

            <View style={[styles.settingItem, { borderBottomColor: theme.borderLight }]}>
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuItemIcon, { backgroundColor: theme.surfaceSecondary }]}>
                  <Ionicons name={isDarkMode ? "moon" : "moon-outline"} size={20} color={theme.secondary} />
                </View>
                <View style={styles.menuItemText}>
                  <Text style={[styles.menuItemTitle, { color: theme.text }]}>Dark Mode</Text>
                  <Text style={[styles.menuItemSubtitle, { color: theme.textSecondary }]}>Switch to dark theme</Text>
                </View>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={toggleDarkMode}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor="#ffffff"
              />
            </View>

            <View style={[styles.settingItem, { borderBottomColor: 'transparent' }]}>
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuItemIcon, { backgroundColor: theme.surfaceSecondary }]}>
                  <Ionicons name="finger-print-outline" size={20} color={theme.secondary} />
                </View>
                <View style={styles.menuItemText}>
                  <Text style={[styles.menuItemTitle, { color: theme.text }]}>Biometric Login</Text>
                  <Text style={[styles.menuItemSubtitle, { color: theme.textSecondary }]}>Use fingerprint or Face ID</Text>
                </View>
              </View>
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor="#ffffff"
              />
            </View>
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={[styles.appVersion, { color: theme.textMuted }]}>DaleShop v1.0.0</Text>
          <View style={styles.appLinks}>
            <Pressable style={styles.appLink}>
              <Text style={[styles.appLinkText, { color: theme.primary }]}>Privacy Policy</Text>
            </Pressable>
            <Text style={[styles.appLinkDivider, { color: theme.textMuted }]}>•</Text>
            <Pressable style={styles.appLink}>
              <Text style={[styles.appLinkText, { color: theme.primary }]}>Terms of Service</Text>
            </Pressable>
          </View>
        </View>

        {/* Logout Button */}
        <Pressable 
          style={[styles.logoutButton, { 
            backgroundColor: theme.card, 
            borderColor: isDarkMode ? '#7F1D1D' : '#FEE2E2' 
          }]} 
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color={theme.error} />
          <Text style={[styles.logoutText, { color: theme.error }]}>Sign Out</Text>
        </Pressable>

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
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  settingsButton: {
    padding: 8,
    borderRadius: 8,
  },
  content: {
    flex: 1,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginTop: 20,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E5E7EB',
  },
  userInfo: {
    flex: 1,
    marginLeft: 16,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    marginBottom: 2,
  },
  memberSince: {
    fontSize: 12,
  },
  editButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 24,
    marginBottom: 24,
    paddingVertical: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 24,
    marginBottom: 24,
    paddingVertical: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionButton: {
    alignItems: 'center',
    minWidth: 60,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  menuSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    marginHorizontal: 24,
  },
  menuGroup: {
    marginHorizontal: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuItemText: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 14,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  appInfo: {
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  appVersion: {
    fontSize: 14,
    marginBottom: 8,
  },
  appLinks: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appLink: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  appLinkText: {
    fontSize: 14,
  },
  appLinkDivider: {
    fontSize: 14,
    marginHorizontal: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  bottomSpacing: {
    height: 40,
  },
});