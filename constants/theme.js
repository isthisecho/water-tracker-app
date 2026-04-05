import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { Colors } from './colors';

export const LightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.light.primary,
    primaryContainer: Colors.light.surfaceVariant,
    secondary: Colors.light.secondary,
    secondaryContainer: Colors.light.surfaceVariant,
    background: Colors.light.background,
    surface: Colors.light.surface,
    surfaceVariant: Colors.light.surfaceVariant,
    error: Colors.light.error,
    onPrimary: '#FFFFFF',
    onBackground: Colors.light.text,
    onSurface: Colors.light.text,
    onSurfaceVariant: Colors.light.textSecondary,
    outline: Colors.light.border,
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level0: Colors.light.background,
      level1: Colors.light.surface,
      level2: Colors.light.surfaceVariant,
    },
  },
};

export const DarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: Colors.dark.primary,
    primaryContainer: Colors.dark.surfaceVariant,
    secondary: Colors.dark.secondary,
    secondaryContainer: Colors.dark.surfaceVariant,
    background: Colors.dark.background,
    surface: Colors.dark.surface,
    surfaceVariant: Colors.dark.surfaceVariant,
    error: Colors.dark.error,
    onPrimary: '#FFFFFF',
    onBackground: Colors.dark.text,
    onSurface: Colors.dark.text,
    onSurfaceVariant: Colors.dark.textSecondary,
    outline: Colors.dark.border,
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level0: Colors.dark.background,
      level1: Colors.dark.surface,
      level2: Colors.dark.surfaceVariant,
    },
  },
};
