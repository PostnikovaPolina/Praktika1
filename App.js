import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { PlantProvider } from './store/PlantContext';
import RootNavigator from './navigation/RootNavigator';
import { COLORS } from './constants/theme';

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.background,
  },
};

export default function App() {
  return (
    <PlantProvider>
      <NavigationContainer theme={MyTheme}>
        <RootNavigator />
      </NavigationContainer>
    </PlantProvider>
  );
}
