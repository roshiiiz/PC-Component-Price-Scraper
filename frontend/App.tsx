import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TouchableOpacity, Text } from 'react-native';

import { ThemeProvider, useTheme } from './src/providers/ThemeProvider';
import { BuildPlannerView } from './src/views/BuildPlannerView';
import { PriceHistoryView } from './src/views/PriceHistoryView';
import { AlertsView } from './src/views/AlertsView';

const Tab = createBottomTabNavigator();

const ThemeToggleButton = () => {
  const { isDark, toggleTheme, theme } = useTheme();
  return (
    <TouchableOpacity onPress={toggleTheme} style={{ marginRight: 16 }}>
      <Text style={{ color: theme.accent, fontWeight: 'bold' }}>
        {isDark ? 'LIGHT' : 'DARK'}
      </Text>
    </TouchableOpacity>
  );
};

const AppNavigator = () => {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.surface,
            borderBottomWidth: 1,
            borderBottomColor: theme.border,
            shadowColor: 'transparent',
          },
          headerTintColor: theme.text,
          headerRight: () => <ThemeToggleButton />,
          tabBarStyle: {
            backgroundColor: theme.surface,
            borderTopWidth: 1,
            borderTopColor: theme.border,
          },
          tabBarActiveTintColor: theme.accent,
          tabBarInactiveTintColor: theme.textSecondary,
        }}
      >
        <Tab.Screen name="Build" component={BuildPlannerView} />
        <Tab.Screen name="History" component={PriceHistoryView} />
        <Tab.Screen name="Alerts" component={AlertsView} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
