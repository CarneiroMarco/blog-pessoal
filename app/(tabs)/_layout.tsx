import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import Ionicons from '@expo/vector-icons/Ionicons';


export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Página Inicial',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="Hobbies"
        options={{
          title: 'Hobbies',
          tabBarIcon: ({ color }) => <AntDesign name="hourglass" size={24} color="white" />,
        }}
      />
       <Tabs.Screen
        name="Arte"
        options={{
          title: 'Arte',
          tabBarIcon: ({ color }) => <Entypo name="brush" size={24} color="white" />,
        }}
      />
       <Tabs.Screen
        name="Viagens"
        options={{
          title: 'Viagens',
          tabBarIcon: ({ color }) => <FontAwesome name="plane" size={24} color="white" />,
        }}
      />
       <Tabs.Screen
        name="Profissão"
        options={{
          title: 'Profissão',
          tabBarIcon: ({ color }) => <MaterialIcons name="card-travel" size={24} color="white" />,
        }}
      />
       <Tabs.Screen
        name="Gastronomia"
        options={{
          title: 'Gastronomia',
          tabBarIcon: ({ color }) => <Ionicons name="fast-food" size={24} color="white" />,
        }}
      />
    </Tabs>
  );
}
