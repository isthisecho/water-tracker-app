import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text, useTheme, IconButton } from 'react-native-paper';
import { formatMl, formatTime } from '../utils/waterCalculator';
import { BEVERAGES } from '../constants/beverages';

const DrinkLogItem = ({ entry, onDelete }) => {
  const theme = useTheme();

  // beverageId'ye göre 3D ikonu bul
  const beverage = BEVERAGES.find((b) => b.id === entry.beverageId);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.dark ? 'rgba(255,255,255,0.05)' : theme.colors.surface,
          borderColor: theme.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
        },
      ]}
    >
      <View style={styles.iconContainer}>
        {beverage?.image ? (
          <Image
            source={beverage.image}
            style={styles.beverageImage}
            resizeMode="contain"
          />
        ) : (
          <Text style={{ fontSize: 22 }}>💧</Text>
        )}
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: theme.colors.onSurface }]}>
          {entry.beverageName}
        </Text>
        <Text style={[styles.detail, { color: theme.colors.onSurfaceVariant }]}>
          {formatMl(entry.totalAmount)} → 💧 {formatMl(entry.waterAmount)}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.time, { color: theme.colors.onSurfaceVariant }]}>
          {formatTime(entry.timestamp)}
        </Text>
        <IconButton
          icon="close-circle-outline"
          size={18}
          iconColor={theme.colors.onSurfaceVariant}
          onPress={() => onDelete(entry.id)}
          style={styles.deleteBtn}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  beverageImage: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
  },
  detail: {
    fontSize: 12,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 11,
    fontWeight: '500',
  },
  deleteBtn: {
    margin: 0,
    marginTop: -4,
  },
});

export default DrinkLogItem;
