import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Bell, MessageCircle } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TravelColors } from '@/constants/Colors';

interface TopNavBarProps {
  title?: string;
  showIcons?: boolean;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ title = 'TripOtter', showIcons = true }) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={[TravelColors.primary.blue, TravelColors.primary.cyan]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.title}>{title}</Text>
        {showIcons && (
          <View style={styles.iconContainer}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => router.push('/notifications')}
            >
              <Bell size={24} color={TravelColors.neutral.white} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => router.push('/messages')}
            >
              <MessageCircle size={24} color={TravelColors.neutral.white} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>5</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  gradient: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    paddingHorizontal: 16,
    minHeight: Platform.OS === 'ios' ? 44 : 56, // Standard heights: 44 for iOS, 56 for Android
  },
  title: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: Platform.OS === 'ios' ? 17 : 20, // Standard sizes: 17 for iOS, 20 for Android
    fontWeight: Platform.OS === 'ios' ? '600' : 'bold',
    color: TravelColors.neutral.white,
  },
  iconContainer: {
    flexDirection: 'row',
    gap: Platform.OS === 'ios' ? 20 : 16, // Slightly wider spacing on iOS
  },
  iconButton: {
    position: 'relative',
    padding: Platform.OS === 'ios' ? 6 : 8, // Larger touch targets on Android
    minWidth: 44, // Minimum touch target size
    minHeight: 44, // Minimum touch target size
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? -4 : -2,
    right: Platform.OS === 'ios' ? -4 : -2,
    backgroundColor: TravelColors.semantic.error,
    borderRadius: 10,
    minWidth: Platform.OS === 'ios' ? 18 : 20,
    height: Platform.OS === 'ios' ? 18 : 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Platform.OS === 'ios' ? 4 : 3,
  },
  badgeText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: Platform.OS === 'ios' ? 10 : 9,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
});