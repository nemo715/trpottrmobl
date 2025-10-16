import React from 'react';
import { Tabs } from 'expo-router';
import { Home, Compass, PlusCircle, Users, User } from 'lucide-react-native';
import { TravelColors } from '@/constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: TravelColors.primary.blue,
        tabBarInactiveTintColor: TravelColors.neutral.gray400,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: TravelColors.neutral.white,
          borderTopWidth: 1,
          borderTopColor: TravelColors.neutral.gray200,
          height: 70,
          paddingBottom: 16,
          paddingTop: 16,
          marginBottom: 20, // Increased margin to ensure proper spacing above system navigation
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ size, color }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ size, color }) => <Compass size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: 'Create',
          tabBarIcon: ({ size, color }) => <PlusCircle size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="tribes"
        options={{
          title: 'Tribes',
          tabBarIcon: ({ size, color }) => <Users size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ size, color }) => <User size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}