import React from 'react';
import { View, Text, Pressable, StyleSheet, Image, ScrollView, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Hero Section with Background Image */}
      <View style={styles.heroSection}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
          }}
          style={styles.backgroundImage}
        />
        
        {/* Overlay */}
        <View style={styles.overlay} />
        
        {/* Content */}
        <View style={styles.heroContent}>
          {/* Floating Product Cards */}
          <View style={styles.floatingCards}>
            <View style={[styles.productCard, styles.card1]}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80'
                }}
                style={styles.cardImage}
              />
            </View>
            
            <View style={[styles.productCard, styles.card2]}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80'
                }}
                style={styles.cardImage}
              />
            </View>
            
            <View style={[styles.productCard, styles.card3]}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=320&q=80'
                }}
                style={styles.cardImage}
              />
            </View>
          </View>
          
          <View style={styles.logoContainer}>
            {/* App Logo/Name */}
            <View style={styles.logoBackground}>
              <Text style={styles.logoText}>
                Dale<Text style={styles.logoAccent}>Shop</Text>
              </Text>
            </View>
            
            <Text style={styles.subtitle}>
              🛍️ Discover amazing products{'\n'}
              ⚡ Lightning fast delivery{'\n'}
              💎 Unbeatable prices
            </Text>
            
            {/* Feature badges */}
            <View style={styles.badgeContainer}>
              <View style={styles.badge}>
                <Ionicons name="shield-checkmark" size={16} color="#10b981" />
                <Text style={styles.badgeText}>Secure</Text>
              </View>
              <View style={styles.badge}>
                <Ionicons name="flash" size={16} color="#f59e0b" />
                <Text style={styles.badgeText}>Fast</Text>
              </View>
              <View style={styles.badge}>
                <Ionicons name="heart" size={16} color="#ef4444" />
                <Text style={styles.badgeText}>Trusted</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Action Section */}
      <View style={styles.actionSection}>
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>10K+</Text>
            <Text style={styles.statLabel}>Products</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>50K+</Text>
            <Text style={styles.statLabel}>Happy Customers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>4.9⭐</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>
        
        <Pressable
          style={[styles.button, styles.primaryButton]}
          onPress={() => router.push('/(auth)/login')}
        >
          <Ionicons name="rocket" size={20} color="#ffffff" style={styles.buttonIcon} />
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </Pressable>
        
        <Pressable
          style={[styles.button, styles.secondaryButton]}
          onPress={() => router.push('/(tabs)')}
        >
          <Ionicons name="eye" size={20} color="#374151" style={styles.buttonIcon} />
          <Text style={styles.secondaryButtonText}>Browse as Guest</Text>
        </Pressable>
        
        <View style={styles.signInContainer}>
          <Text style={styles.signInText}>Already have an account? </Text>
          <Pressable onPress={() => router.push('/(auth)/login')}>
            <Text style={styles.signInLink}>Sign In →</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  heroSection: {
    flex: 1,
    position: 'relative',
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(37, 99, 235, 0.8)',
  },
  heroContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 60,
  },
  floatingCards: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    height: 200,
  },
  productCard: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    overflow: 'hidden',
  },
  card1: {
    top: 20,
    left: 30,
    transform: [{ rotate: '-10deg' }],
  },
  card2: {
    top: 60,
    right: 40,
    transform: [{ rotate: '15deg' }],
  },
  card3: {
    top: 120,
    left: width * 0.4,
    transform: [{ rotate: '-5deg' }],
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoBackground: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 20,
  },
  logoText: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  logoAccent: {
    color: '#fbbf24',
  },
  subtitle: {
    color: '#ffffff',
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.95,
    lineHeight: 24,
    marginBottom: 20,
  },
  badgeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  actionSection: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: '#ffffff',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    paddingVertical: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  button: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    marginRight: 8,
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  secondaryButtonText: {
    color: '#374151',
    fontSize: 18,
    fontWeight: '600',
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 16,
  },
  signInText: {
    color: '#6b7280',
  },
  signInLink: {
    color: '#2563eb',
    fontWeight: '600',
  },
});