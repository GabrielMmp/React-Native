import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, Tabs } from 'expo-router';
import { Pressable, TextStyle } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useFonts } from 'expo-font';

// ==================== FONTE BUBBLEGUM ====================
export default function TabLayout() {
  const colorScheme = useColorScheme();

  // Carregando a fonte Bubblegum
  const [fontsLoaded] = useFonts({
    Bubblegum: require('../../assets/fonts/Bubblegum.ttf'), 
  });

  // Enquanto a fonte não carrega, não renderiza (ou pode mostrar um splash)
  if (!fontsLoaded) {
    return null;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? 'light'].tabIconDefault,
        headerShown: useClientOnlyValue(false, true),

        // Estilo da Tab Bar
        tabBarStyle: {
          backgroundColor: 'rgba(128, 128, 128, 0.95)', // cinza como no seu site
          borderTopWidth: 0,
          elevation: 10,
        },

        // Fonte na Tab Bar
        tabBarLabelStyle: {
          fontFamily: 'Bubblegum',
          fontSize: 13,
        } as TextStyle,

        // Header Style
        headerStyle: {
          backgroundColor: 'rgba(128, 128, 128, 0.9)',
        },
        headerTintColor: '#F0F8FF',
        headerTitleStyle: {
          fontFamily: 'Bubblegum',
          fontSize: 24,
        } as TextStyle,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
          

        }}
      />

      <Tabs.Screen
        name="two"
        options={{
          title: 'Discografia',
          tabBarIcon: ({ color }) => <TabBarIcon name="music" color={color} />,
        }}
      />
    </Tabs>
  );
}

// Componente do ícone (mantido igual)
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}