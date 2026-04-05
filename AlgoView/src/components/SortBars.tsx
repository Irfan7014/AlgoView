import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { ArrayElement, ElementState } from '../algorithms/types';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

const STATE_COLORS: Record<ElementState, string> = {
  [ElementState.NEUTRAL]: Colors.neutral,
  [ElementState.ACTIVE]: Colors.amber,
  [ElementState.COMPARING]: Colors.amber,
  [ElementState.FOUND]: Colors.green,
  [ElementState.SORTED]: Colors.green,
  [ElementState.ELIMINATED]: Colors.red,
};

interface BarProps {
  element: ArrayElement;
  maxValue: number;
  barWidth: number;
}

function Bar({ element, maxValue, barWidth }: BarProps) {
  const color = STATE_COLORS[element.state];
  const heightPercent = Math.max((element.value / maxValue) * 100, 8);
  const heightAnim = useRef(new Animated.Value(heightPercent)).current;

  useEffect(() => {
    Animated.timing(heightAnim, {
      toValue: heightPercent,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [heightPercent]);

  const heightInterpolated = heightAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.barContainer, { width: barWidth }]}>
      <Text style={[styles.barValue, { color }]}>{element.value}</Text>
      <Animated.View
        style={[
          styles.bar,
          {
            backgroundColor: color,
            width: barWidth - 4,
            height: heightInterpolated,
            borderRadius: BorderRadius.sm,
          },
        ]}
      />
    </View>
  );
}

interface SortBarsProps {
  elements: ArrayElement[];
}

export function SortBars({ elements }: SortBarsProps) {
  const maxValue = Math.max(...elements.map((e) => e.value), 1);
  const screenWidth = Dimensions.get('window').width - Spacing.lg * 2 - 32;
  const barWidth = Math.max(Math.floor(screenWidth / elements.length), 20);

  return (
    <View style={styles.container}>
      <View style={styles.barsRow}>
        {elements.map((el, i) => (
          <Bar key={i} element={el} maxValue={maxValue} barWidth={barWidth} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 180,
    justifyContent: 'center',
    gap: 4,
  },
  barContainer: {
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    minHeight: 8,
  },
  barValue: {
    fontSize: Typography.fontSizeXS,
    fontWeight: Typography.fontWeightBold,
    marginBottom: 2,
  },
});
