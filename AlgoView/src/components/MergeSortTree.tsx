import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import { MergeSortRow, ArrayElement, ElementState } from '../algorithms/types';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

const STATE_COLORS: Record<ElementState, { bg: string; border: string; text: string }> = {
  [ElementState.NEUTRAL]: { bg: Colors.neutral, border: Colors.neutralLight, text: Colors.textPrimary },
  [ElementState.ACTIVE]: { bg: Colors.amberLight, border: Colors.amber, text: Colors.amber },
  [ElementState.COMPARING]: { bg: Colors.purpleLight, border: Colors.purple, text: Colors.purple },
  [ElementState.FOUND]: { bg: Colors.greenLight, border: Colors.green, text: Colors.green },
  [ElementState.SORTED]: { bg: Colors.greenLight, border: Colors.green, text: Colors.green },
  [ElementState.ELIMINATED]: { bg: Colors.redLight, border: Colors.red, text: Colors.red },
};

interface ElementCellProps {
  element: ArrayElement;
}

function ElementCell({ element }: ElementCellProps) {
  const c = STATE_COLORS[element.state];
  const isActive = element.state !== ElementState.NEUTRAL;
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: isActive ? 1.1 : 1,
      useNativeDriver: true,
      damping: 12,
    }).start();
  }, [isActive]);

  return (
    <Animated.View
      style={[
        styles.cell,
        { backgroundColor: c.bg, borderColor: c.border },
        { transform: [{ scale }] },
      ]}
    >
      <Text style={[styles.cellText, { color: c.text }]}>{element.value}</Text>
    </Animated.View>
  );
}

interface MergeSortTreeProps {
  rows: MergeSortRow[];
}

export function MergeSortTree({ rows }: MergeSortTreeProps) {
  return (
    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {rows.map((row) => (
          <View key={row.depth} style={styles.depthRow}>
            <Text style={styles.depthLabel}>D{row.depth}</Text>
            <View style={styles.subarraysRow}>
              {row.subarrays.map((sub, si) => (
                <View key={si} style={styles.subarray}>
                  {sub.map((el, ei) => (
                    <ElementCell key={ei} element={el} />
                  ))}
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    maxHeight: 280,
  },
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  depthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  depthLabel: {
    color: Colors.textMuted,
    fontSize: Typography.fontSizeXS,
    fontWeight: Typography.fontWeightBold,
    width: 20,
  },
  subarraysRow: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  subarray: {
    flexDirection: 'row',
    gap: Spacing.xs,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cell: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellText: {
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightBold,
  },
});
