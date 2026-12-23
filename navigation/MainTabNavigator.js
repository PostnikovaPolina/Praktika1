import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

import DashboardScreen from '../screens/DashboardScreen';
import CalendarScreen from '../screens/CalendarScreen';
import FormScreen from '../screens/FormScreen';
import ScannerScreen from '../screens/ScannerScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator({ route }) {
  const userEmail = route?.params?.email;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textInactive,
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          elevation: 8,
          backgroundColor: COLORS.card,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'leaf';
          if (route.name === 'Растения') iconName = focused ? 'leaf' : 'leaf-outline';
          else if (route.name === 'Календарь') iconName = focused ? 'calendar' : 'calendar-outline';
          else if (route.name === 'Добавить') iconName = focused ? 'add-circle' : 'add-circle-outline';
          else if (route.name === 'Сканер') iconName = focused ? 'scan' : 'scan-outline';
          else if (route.name === 'Профиль') iconName = focused ? 'person' : 'person-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Растения" component={DashboardScreen} />
      <Tab.Screen name="Календарь" component={CalendarScreen} />
      <Tab.Screen name="Добавить" component={FormScreen} />
      <Tab.Screen name="Сканер" component={ScannerScreen} />
      <Tab.Screen name="Профиль">
        {(props) => <ProfileScreen {...props} userEmail={userEmail} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
