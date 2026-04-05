import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { Text, useTheme } from 'react-native-paper';
import { formatMl, formatPercentage } from '../utils/waterCalculator';

const CircularProgress = ({ current, goal, size = 220, strokeWidth = 14 }) => {
  const theme = useTheme();
  const [displayProgress, setDisplayProgress] = useState(0);
  const animationRef = useRef(null);
  const progress = goal > 0 ? Math.min(current / goal, 1) : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  useEffect(() => {
    // Basit animasyon - iOS native ile uyumlu
    if (animationRef.current) {
      clearInterval(animationRef.current);
    }

    const startVal = displayProgress;
    const endVal = progress;
    const duration = 600; // ms
    const steps = 30;
    const stepDuration = duration / steps;
    const diff = endVal - startVal;
    let step = 0;

    animationRef.current = setInterval(() => {
      step++;
      const easeOut = 1 - Math.pow(1 - step / steps, 3);
      const newVal = startVal + diff * easeOut;
      setDisplayProgress(newVal);

      if (step >= steps) {
        clearInterval(animationRef.current);
        setDisplayProgress(endVal);
      }
    }, stepDuration);

    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, [progress]);

  const strokeDashoffset = circumference * (1 - displayProgress);
  const isComplete = current >= goal;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={isComplete ? '#4CAF50' : theme.colors.primary} />
            <Stop offset="100%" stopColor={isComplete ? '#81C784' : '#0D47A1'} />
          </LinearGradient>
        </Defs>
        {/* Arka plan dairesi */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={theme.dark ? 'rgba(66, 165, 245, 0.12)' : '#E3F2FD'}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* İlerleme dairesi */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke="url(#progressGrad)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90, ${center}, ${center})`}
        />
      </Svg>
      <View style={styles.textContainer}>
        <Text
          style={[
            styles.currentAmount,
            { color: isComplete ? '#4CAF50' : theme.colors.primary },
          ]}
        >
          {formatMl(current)}
        </Text>
        <Text style={[styles.goalText, { color: theme.colors.onSurfaceVariant }]}>
          / {formatMl(goal)}
        </Text>
        <Text
          style={[
            styles.percentageText,
            { color: isComplete ? '#4CAF50' : theme.colors.onSurfaceVariant },
          ]}
        >
          {isComplete ? '🎉 Hedefe Ulaştın!' : formatPercentage(progress)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentAmount: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1,
  },
  goalText: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 2,
  },
  percentageText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
  },
});

export default CircularProgress;
