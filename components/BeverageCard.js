import React from 'react';
import { View, StyleSheet, Pressable, Image } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import * as Haptics from 'expo-haptics';

const BeverageCard = ({ beverage, onPress, selected }) => {
  const theme = useTheme();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress(beverage);
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: selected
            ? (theme.dark ? 'rgba(66, 165, 245, 0.22)' : 'rgba(30, 136, 229, 0.10)')
            : (theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.02)'),
          borderColor: selected ? theme.colors.primary : 'transparent',
          borderWidth: selected ? 2 : 0,
          transform: [{ scale: pressed ? 0.92 : 1 }],
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      {/* 3D İkon */}
      <View style={styles.imageWrapper}>
        <Image
          source={beverage.image}
          style={styles.beverageImage}
          resizeMode="contain"
        />
      </View>

      {/* İsim */}
      <Text
        style={[
          styles.name,
          {
            color: selected ? theme.colors.primary : theme.colors.onSurface,
            fontWeight: selected ? '700' : '500',
          },
        ]}
        numberOfLines={2}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
      >
        {beverage.name}
      </Text>

      {/* Seçim badge */}
      {selected && (
        <View style={[styles.checkBadge, { backgroundColor: theme.colors.primary }]}>
          <Text style={styles.checkIcon}>✓</Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 16,
    width: 72,
    minHeight: 88,
    gap: 4,
    position: 'relative',
  },
  imageWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  beverageImage: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  name: {
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 13,
  },
  checkBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
});

export default BeverageCard;
