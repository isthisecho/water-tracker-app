import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { PaperProvider, adaptNavigationTheme } from 'react-native-paper';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  DarkTheme as NavigationDarkTheme,
  DefaultTheme as NavigationDefaultTheme,
  ThemeProvider,
} from '@react-navigation/native';
import { LightTheme, DarkTheme } from '../constants/theme';
import { useWaterTracker } from '../hooks/useWaterTracker';

// Navigation theme'lerini Paper ile uyumlu hale getir
const { LightTheme: AdaptedLightTheme, DarkTheme: AdaptedDarkTheme } =
  adaptNavigationTheme({
    reactNavigationLight: NavigationDefaultTheme,
    reactNavigationDark: NavigationDarkTheme,
  });

// Birleştirilmiş temalar
const CombinedLightTheme = {
  ...AdaptedLightTheme,
  ...LightTheme,
  colors: {
    ...AdaptedLightTheme.colors,
    ...LightTheme.colors,
  },
};

const CombinedDarkTheme = {
  ...AdaptedDarkTheme,
  ...DarkTheme,
  colors: {
    ...AdaptedDarkTheme.colors,
    ...DarkTheme.colors,
  },
};

// Context oluştur
export const AppContext = createContext(null);

export const useAppContext = () => useContext(AppContext);

export default function RootLayout() {
  const systemColorScheme = useColorScheme();
  const tracker = useWaterTracker();

  const isDark = tracker.settings.isDarkMode !== undefined
    ? tracker.settings.isDarkMode
    : systemColorScheme === 'dark';

  const paperTheme = isDark ? CombinedDarkTheme : CombinedLightTheme;

  const contextValue = useMemo(() => ({
    ...tracker,
    isDark,
    toggleTheme: () => {
      tracker.updateSettings({ isDarkMode: !isDark });
    },
  }), [tracker, isDark]);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={paperTheme}>
        <ThemeProvider value={paperTheme}>
          <AppContext.Provider value={contextValue}>
            <StatusBar style={isDark ? 'light' : 'dark'} />
            <Slot />
          </AppContext.Provider>
        </ThemeProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
