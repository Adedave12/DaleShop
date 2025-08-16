import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';

const ThemeContext = createContext();

// Light theme colors
export const lightTheme = {
  background: '#ffffff',
  surface: '#ffffff',
  surfaceSecondary: '#F9FAFB',
  primary: '#2563EB',
  primaryLight: '#3B82F6',
  secondary: '#6B7280',
  accent: '#F59E0B',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  text: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  shadow: 'rgba(0, 0, 0, 0.1)',
  overlay: 'rgba(0, 0, 0, 0.5)',
  card: '#ffffff',
  input: '#F9FAFB',
  disabled: '#D1D5DB',
  statusBarStyle: 'dark',
};

// Dark theme colors
export const darkTheme = {
  background: '#111827',
  surface: '#1F2937',
  surfaceSecondary: '#374151',
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  secondary: '#9CA3AF',
  accent: '#FBBF24',
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  text: '#F9FAFB',
  textSecondary: '#D1D5DB',
  textMuted: '#9CA3AF',
  border: '#374151',
  borderLight: '#4B5563',
  shadow: 'rgba(0, 0, 0, 0.3)',
  overlay: 'rgba(0, 0, 0, 0.7)',
  card: '#1F2937',
  input: '#374151',
  disabled: '#6B7280',
  statusBarStyle: 'light',
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load theme preference from storage on app start
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('darkMode');
      if (savedTheme !== null) {
        setIsDarkMode(JSON.parse(savedTheme));
      }
    } catch (error) {
      console.log('Error loading theme preference:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDarkMode = async () => {
    try {
      const newValue = !isDarkMode;
      setIsDarkMode(newValue);
      await AsyncStorage.setItem('darkMode', JSON.stringify(newValue));
    } catch (error) {
      console.log('Error saving theme preference:', error);
    }
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  const value = {
    isDarkMode,
    toggleDarkMode,
    theme,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>
      <StatusBar style={theme.statusBarStyle} />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};