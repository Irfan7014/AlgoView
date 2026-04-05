import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SearchStep } from '../algorithms/types';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

interface BinarySearchPointersProps {
  step: SearchStep;
  elementCount: number;
}

const BOX_WIDTH = 48;
const BOX_GAP = 8;

export function BinarySearchPointers({ step, elementCount }: BinarySearchPointersProps) {
  const { low, mid, high } = step;
  if (low === undefined || high === undefined) return null;

  const pointers = [
    { index: low, label: 'LOW', color: Colors.blue },
    { index: mid, label: 'MID', color: Colors.amber },
    { index: high, label: 'HIGH', color: Colors.purple },
  ].filter((p) => p.index !== undefined) as { index: number; label: string; color: string }[];

  // Deduplicate by index (e.g. low==mid==high)
  const seen = new Set<number>();
  const unique = pointers.filter((p) => {
    if (seen.has(p.index)) return false;
    seen.add(p.index);
    return true;
  });

  const rowWidth = elementCount * (BOX_WIDTH + BOX_GAP) - BOX_GAP;
  const centerOffset = (BOX_WIDTH + BOX_GAP) / 2 - BOX_WIDTH / 2;

  return (
    <View style={[styles.container, { width: rowWidth }]}>
      {unique.map(({ index, label, color }) => (
        <View
          key={label}
          style={[
            styles.pointer,
            {
              left: index * (BOX_WIDTH + BOX_GAP) + centerOffset,
              borderColor: color,
              backgroundColor: color + '22',
            },
          ]}
        >
          <Text style={[styles.label, { color }]}>{label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 28,
    position: 'relative',
    alignSelf: 'center',
    marginTop: Spacing.xs,
  },
  pointer: {
    position: 'absolute',
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    paddingHorizontal: 4,
    paddingVertical: 2,
    alignItems: 'center',
  },
  label: {
    fontSize: Typography.fontSizeXS,
    fontWeight: Typography.fontWeightBold,
    letterSpacing: 0.5,
  },
});
