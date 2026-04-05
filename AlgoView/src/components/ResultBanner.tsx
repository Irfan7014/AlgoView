import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

type ResultType = 'found' | 'not-found' | 'sorted';

const RESULT_CONFIG: Record<
  ResultType,
  { emoji: string; title: string; color: string; bg: string }
> = {
  found: { emoji: '🎯', title: 'Found!', color: Colors.green, bg: Colors.greenLight },
  'not-found': { emoji: '🔍', title: 'Not Found', color: Colors.red, bg: Colors.redLight },
  sorted: { emoji: '✅', title: 'Array Sorted!', color: Colors.green, bg: Colors.greenLight },
};

interface ResultBannerProps {
  result: ResultType;
  detail?: string;
  onTryAgain: () => void;
}

export function ResultBanner({ result, detail, onTryAgain }: ResultBannerProps) {
  const config = RESULT_CONFIG[result];
  const scale = useRef(new Animated.Value(0.8)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, damping: 10, stiffness: 120 }),
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: config.bg, borderColor: config.color },
        { transform: [{ scale }], opacity },
      ]}
    >
      <Text style={styles.emoji}>{config.emoji}</Text>
      <Text style={[styles.title, { color: config.color }]}>{config.title}</Text>
      {!!detail && <Text style={styles.detail}>{detail}</Text>}
      <TouchableOpacity style={[styles.button, { borderColor: config.color }]} onPress={onTryAgain}>
        <Text style={[styles.buttonText, { color: config.color }]}>Try Again</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  emoji: {
    fontSize: 36,
  },
  title: {
    fontSize: Typography.fontSizeXL,
    fontWeight: Typography.fontWeightBold,
  },
  detail: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSizeSM,
    textAlign: 'center',
  },
  button: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
  },
  buttonText: {
    fontSize: Typography.fontSizeMD,
    fontWeight: Typography.fontWeightSemibold,
  },
});
