import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { PlantProvider } from './store/PlantContext';
import RootNavigator from './navigation/RootNavigator';
export default function App() {
  return (
    <SafeAreaProvider>
      <PlantProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </PlantProvider>
    </SafeAreaProvider>
  );
}