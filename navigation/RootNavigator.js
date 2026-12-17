import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import DetailScreen from '../screens/DetailScreen';
import FormScreen from '../screens/FormScreen';
import CalendarScreen from '../screens/CalendarScreen';
import ScannerScreen from '../screens/ScannerScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ route }) {
  const userEmail = route?.params?.email;
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.textInactive,
        tabBarStyle: {
          backgroundColor: '#FFF',
          borderTopWidth: 0,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
        tabBarIcon: ({ focused, color, size }) => {
          let icon = 'leaf-outline';
          if (route.name === 'Растения') icon = focused ? 'leaf' : 'leaf-outline';
          if (route.name === 'Календарь') icon = focused ? 'calendar' : 'calendar-outline';
          if (route.name === 'Добавить') icon = focused ? 'add-circle' : 'add-circle-outline';
          if (route.name === 'Сканер') icon = focused ? 'scan' : 'scan-outline';
          if (route.name === 'Профиль') icon = focused ? 'person' : 'person-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Растения" component={DashboardScreen} />
      <Tab.Screen name="Календарь" component={CalendarScreen} />
      <Tab.Screen name="Добавить" component={FormScreen} />
      <Tab.Screen name="Сканер" component={ScannerScreen} />
      <Tab.Screen name="Профиль">
  {(props) => (
    <ProfileScreen
      {...props}
      user={{ email: userEmail }}
      onLogout={() => props.navigation.replace('Login')}
    />
  )}
</Tab.Screen>

    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Детали" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
