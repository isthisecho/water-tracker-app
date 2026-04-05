import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const QuickAddButton = ({ amount, onPress }) => {
  const theme = useTheme();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress(amount);
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed
            ? theme.colors.primary
            : (theme.dark ? 'rgba(66, 165, 245, 0.18)' : 'rgba(30, 136, 229, 0.08)'),
          borderColor: theme.dark ? 'rgba(66, 165, 245, 0.4)' : 'rgba(30, 136, 229, 0.2)',
          transform: [{ scale: pressed ? 0.93 : 1 }],
        },
      ]}
    >
      {({ pressed }) => (
        <>
          <MaterialCommunityIcons
            name="water-plus"
            size={18}
            color={pressed ? '#FFFFFF' : theme.colors.primary}
          />
          <Text
            style={[
              styles.label,
              { color: pressed ? '#FFFFFF' : theme.colors.primary },
            ]}
          >
            {amount}ml
          </Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    gap: 6,
    flex: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
  },
});

export default QuickAddButton;
