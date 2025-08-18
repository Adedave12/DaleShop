import { View, Text, Pressable, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth, useUser } from '@clerk/clerk-expo';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function ProfileScreen() {
  const { isSignedIn, signOut } = useAuth();
  const { user } = useUser();

  const handleSignOut = async () => {
    try {
      await signOut();
      // User will be automatically redirected to auth due to the protection in TabLayout
    } catch (error) {
      Alert.alert('Error', 'Failed to sign out');
    }
  };

  const confirmSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: handleSignOut },
      ]
    );
  };

  // Guest user fallback (this shouldn't normally show due to auth protection)
  if (!isSignedIn) {
    return (
      <View className="flex-1 bg-white">
        <StatusBar style="dark" />
        <View className="flex-1 justify-center items-center px-6">
          <Ionicons name="person-circle-outline" size={100} color="#9CA3AF" />
          <Text className="text-xl font-bold text-gray-900 mt-4 mb-2">Guest User</Text>
          <Text className="text-gray-500 text-center mb-8">
            Sign in to access your profile and personalized features
          </Text>
          
          <Pressable
            className="bg-blue-500 px-8 py-3 rounded-xl mb-4"
            onPress={() => router.push('/(auth)/login')}
          >
            <Text className="text-white font-semibold">Sign In</Text>
          </Pressable>
          
          <Pressable
            className="border border-blue-500 px-8 py-3 rounded-xl"
            onPress={() => router.push('/(auth)/register')}
          >
            <Text className="text-blue-500 font-semibold">Create Account</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const menuItems = [
    { icon: 'person-outline', title: 'Personal Information', subtitle: 'Update your details' },
    { icon: 'bag-outline', title: 'Order History', subtitle: 'View past orders' },
    { icon: 'heart-outline', title: 'Wishlist', subtitle: 'Saved items' },
    { icon: 'location-outline', title: 'Addresses', subtitle: 'Manage shipping addresses' },
    { icon: 'card-outline', title: 'Payment Methods', subtitle: 'Cards and payment options' },
    { icon: 'notifications-outline', title: 'Notifications', subtitle: 'Manage preferences' },
    { icon: 'help-circle-outline', title: 'Help & Support', subtitle: 'Get assistance' },
    { icon: 'information-circle-outline', title: 'About', subtitle: 'App information' },
  ];

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar style="dark" />
      
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white pt-16 pb-6 px-6">
          <View className="flex-row items-center">
            <View className="w-16 h-16 bg-blue-500 rounded-full items-center justify-center mr-4">
              <Text className="text-white text-xl font-bold">
                {user?.firstName?.[0] || user?.emailAddresses?.[0]?.emailAddress?.[0]?.toUpperCase() || 'U'}
              </Text>
            </View>
            
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-900">
                {user?.firstName ? `${user.firstName} ${user?.lastName || ''}` : 'User'}
              </Text>
              <Text className="text-gray-500 mt-1">
                {user?.emailAddresses?.[0]?.emailAddress || 'No email'}
              </Text>
            </View>
            
            <Pressable 
              className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
              onPress={() => Alert.alert('Edit Profile', 'Profile editing coming soon!')}
            >
              <Ionicons name="pencil" size={18} color="#374151" />
            </Pressable>
          </View>
        </View>

        {/* Menu Items */}
        <View className="mt-4">
          {menuItems.map((item, index) => (
            <Pressable
              key={index}
              className="bg-white px-6 py-4 border-b border-gray-100 flex-row items-center"
              onPress={() => Alert.alert('Coming Soon', `${item.title} feature will be available soon!`)}
            >
              <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4">
                <Ionicons name={item.icon as any} size={20} color="#374151" />
              </View>
              
              <View className="flex-1">
                <Text className="text-gray-900 font-medium">{item.title}</Text>
                <Text className="text-gray-500 text-sm mt-0.5">{item.subtitle}</Text>
              </View>
              
              <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
            </Pressable>
          ))}
        </View>

        {/* Sign Out */}
        <View className="mt-6 px-6">
          <Pressable
            className="bg-red-50 border border-red-200 py-4 px-6 rounded-xl flex-row items-center justify-center"
            onPress={confirmSignOut}
          >
            <Ionicons name="log-out-outline" size={20} color="#DC2626" style={{ marginRight: 8 }} />
            <Text className="text-red-600 font-semibold">Sign Out</Text>
          </Pressable>
        </View>

        {/* App Version */}
        <View className="items-center py-8">
          <Text className="text-gray-400 text-sm">DaleShop v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}