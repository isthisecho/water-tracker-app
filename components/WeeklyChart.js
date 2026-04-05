import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { formatMl } from '../utils/waterCalculator';

const WeeklyChart = ({ data, dailyGoal }) => {
  const theme = useTheme();

  if (!data || data.length === 0) return null;

  const maxValue = Math.max(...data.map((d) => d.totalWater), dailyGoal);
  const barMaxHeight = 100;

  return (
    <View style={styles.container}>
      {/* Hedef çizgisi */}
      {maxValue > 0 && (
        <View
          style={[
            styles.goalLine,
            {
              bottom: (dailyGoal / maxValue) * barMaxHeight + 28,
              borderColor: theme.dark ? 'rgba(66, 165, 245, 0.3)' : 'rgba(30, 136, 229, 0.25)',
            },
          ]}
        >
          <Text style={[styles.goalLabel, { color: theme.colors.primary }]}>
            Hedef
          </Text>
        </View>
      )}

      <View style={styles.barsContainer}>
        {data.map((day, index) => {
          const barHeight = maxValue > 0
            ? Math.max((day.totalWater / maxValue) * barMaxHeight, 4)
            : 4;
          const isToday = index === data.length - 1;
          const reachedGoal = day.totalWater >= dailyGoal;

          return (
            <View key={day.dateKey} style={styles.barItem}>
              <Text
                style={[
                  styles.barValue,
                  {
                    color: reachedGoal
                      ? '#4CAF50'
                      : theme.colors.onSurfaceVariant,
                    fontWeight: isToday ? '700' : '500',
                  },
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {day.totalWater > 0 ? formatMl(day.totalWater) : '-'}
              </Text>
              <View
                style={[
                  styles.barTrack,
                  {
                    height: barMaxHeight,
                    backgroundColor: theme.dark
                      ? 'rgba(66, 165, 245, 0.08)'
                      : 'rgba(30, 136, 229, 0.06)',
                  },
                ]}
              >
                <View
                  style={[
                    styles.barFill,
                    {
                      height: barHeight,
                      backgroundColor: reachedGoal
                        ? '#4CAF50'
                        : (isToday ? theme.colors.primary : (theme.dark ? 'rgba(66, 165, 245, 0.5)' : 'rgba(30, 136, 229, 0.4)')),
                    },
                  ]}
                />
              </View>
              <Text
                style={[
                  styles.dayLabel,
                  {
                    color: isToday
                      ? theme.colors.primary
                      : theme.colors.onSurfaceVariant,
                    fontWeight: isToday ? '800' : '500',
                  },
                ]}
              >
                {isToday ? 'Bugün' : day.dayName}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    paddingTop: 8,
  },
  goalLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    zIndex: 1,
  },
  goalLabel: {
    position: 'absolute',
    right: 0,
    top: -18,
    fontSize: 10,
    fontWeight: '600',
  },
  barsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingBottom: 4,
  },
  barItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 2,
  },
  barValue: {
    fontSize: 9,
    textAlign: 'center',
  },
  barTrack: {
    width: '70%',
    maxWidth: 32,
    borderRadius: 8,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: 6,
  },
  dayLabel: {
    fontSize: 10,
    textAlign: 'center',
  },
});

export default WeeklyChart;
