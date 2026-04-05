import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { ArrayElement, ElementState } from '../algorithms/types';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

const STATE_COLORS: Record<ElementState, { bg: string; border: string; text: string }> = {
  [ElementState.NEUTRAL]: { bg: Colors.neutral, border: Colors.neutralLight, text: Colors.textPrimary },
  [ElementState.ACTIVE]: { bg: Colors.amberLight, border: Colors.amber, text: Colors.amber },
  [ElementState.COMPARING]: { bg: Colors.blueLight, border: Colors.blue, text: Colors.blue },
  [ElementState.FOUND]: { bg: Colors.greenLight, border: Colors.green, text: Colors.green },
  [ElementState.SORTED]: { bg: Colors.greenLight, border: Colors.green, text: Colors.green },
  [ElementState.ELIMINATED]: { bg: Colors.redLight, border: Colors.red, text: Colors.red },
};

interface ElementBoxProps {
  element: ArrayElement;
  index: number;
}

function ElementBox({ element, index }: ElementBoxProps) {
  const colors = STATE_COLORS[element.state];
  const isActive = element.state === ElementState.ACTIVE || element.state === ElementState.FOUND;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: isActive ? 1.15 : 1,
      useNativeDriver: true,
      damping: 12,
    }).start();
  }, [isActive]);

  return (
    <Animated.View
      style={[
        styles.box,
        { backgroundColor: colors.bg, borderColor: colors.border },
        { transform: [{ scale }] },
      ]}
    >
      <Text style={[styles.value, { color: colors.text }]}>{element.value}</Text>
      <Text style={styles.index}>{index}</Text>
    </Animated.View>
  );
}

interface SearchBarProps {
  elements: ArrayElement[];
}

export function SearchBar({ elements }: SearchBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {elements.map((el, i) => (
          <ElementBox key={i} element={el} index={i} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  box: {
    width: 48,
    height: 56,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  value: {
    fontSize: Typography.fontSizeMD,
    fontWeight: Typography.fontWeightBold,
  },
  index: {
    fontSize: Typography.fontSizeXS,
    color: Colors.textMuted,
  },
});
