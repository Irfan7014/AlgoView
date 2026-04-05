import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { AlgorithmType } from '../navigation/types';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

const SORT_LIMIT = 20;
const SEARCH_LIMIT = 50;

const PRESETS: Record<AlgorithmType, { label: string; values: number[] }[]> = {
  'linear-search': [
    { label: 'Small', values: [3, 7, 1, 9, 4, 6] },
    { label: 'Medium', values: [15, 3, 22, 8, 11, 6, 19, 2, 14, 7] },
    { label: 'Random', values: Array.from({ length: 12 }, () => Math.floor(Math.random() * 50) + 1) },
  ],
  'binary-search': [
    { label: 'Small', values: [1, 3, 5, 7, 9, 11] },
    { label: 'Medium', values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91] },
    { label: 'Random', values: Array.from(new Set(Array.from({ length: 10 }, () => Math.floor(Math.random() * 100) + 1))).sort((a, b) => a - b) },
  ],
  'bubble-sort': [
    { label: 'Small', values: [5, 3, 8, 1, 9, 2] },
    { label: 'Medium', values: [12, 4, 17, 8, 3, 15, 6, 11, 1, 9] },
    { label: 'Random', values: Array.from({ length: 12 }, () => Math.floor(Math.random() * 50) + 1) },
  ],
  'merge-sort': [
    { label: 'Small', values: [5, 2, 8, 1, 9, 3] },
    { label: 'Medium', values: [10, 3, 7, 1, 8, 5, 4, 9, 6, 2] },
    { label: 'Random', values: Array.from({ length: 8 }, () => Math.floor(Math.random() * 50) + 1) },
  ],
};

interface InputPanelProps {
  algorithm: AlgorithmType;
  onVisualize: (arr: number[], target?: number) => void;
}

const isSearchAlgo = (algo: AlgorithmType) =>
  algo === 'linear-search' || algo === 'binary-search';

export function InputPanel({ algorithm, onVisualize }: InputPanelProps) {
  const [arrayText, setArrayText] = useState('');
  const [targetText, setTargetText] = useState('');
  const [arrayError, setArrayError] = useState('');
  const [targetError, setTargetError] = useState('');

  const limit = isSearchAlgo(algorithm) ? SEARCH_LIMIT : SORT_LIMIT;

  const parseArray = (text: string): { values: number[] | null; error: string } => {
    if (!text.trim()) return { values: null, error: 'Please enter at least 2 numbers.' };
    const parts = text.split(',').map((s) => s.trim()).filter(Boolean);
    const nums: number[] = [];
    for (const p of parts) {
      const n = Number(p);
      if (!p || isNaN(n) || !Number.isInteger(n)) {
        return { values: null, error: 'Please enter integers only (e.g., 3, 1, 4, 1, 5).' };
      }
      nums.push(n);
    }
    if (nums.length < 2) return { values: null, error: 'Please enter at least 2 numbers.' };
    return { values: nums, error: '' };
  };

  const handleVisualize = useCallback(() => {
    const { values, error } = parseArray(arrayText);
    if (!values) {
      setArrayError(error);
      return;
    }
    setArrayError('');

    let trimmed = values;
    if (values.length > limit) {
      trimmed = values.slice(0, limit);
      Alert.alert('Array Trimmed', `Trimmed to ${limit} elements for performance.`);
    }

    if (isSearchAlgo(algorithm)) {
      const t = Number(targetText.trim());
      if (!targetText.trim() || isNaN(t) || !Number.isInteger(t)) {
        setTargetError('Please enter a valid integer target.');
        return;
      }
      setTargetError('');
      onVisualize(trimmed, t);
    } else {
      onVisualize(trimmed);
    }
  }, [arrayText, targetText, algorithm, limit, onVisualize]);

  const applyPreset = (preset: { label: string; values: number[] }) => {
    setArrayText(preset.values.join(', '));
    setArrayError('');
  };

  const isValid = (() => {
    const { values } = parseArray(arrayText);
    if (!values) return false;
    if (isSearchAlgo(algorithm)) {
      const t = Number(targetText.trim());
      return !isNaN(t) && Number.isInteger(t) && targetText.trim() !== '';
    }
    return true;
  })();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Array</Text>
      <TextInput
        style={[styles.input, arrayError ? styles.inputError : null]}
        value={arrayText}
        onChangeText={(t) => { setArrayText(t); setArrayError(''); }}
        placeholder="e.g. 3, 1, 4, 1, 5"
        placeholderTextColor={Colors.textMuted}
        keyboardType="numbers-and-punctuation"
        returnKeyType="done"
      />
      {!!arrayError && <Text style={styles.errorText}>{arrayError}</Text>}

      {isSearchAlgo(algorithm) && (
        <>
          <Text style={[styles.label, { marginTop: Spacing.md }]}>Target Value</Text>
          <TextInput
            style={[styles.input, targetError ? styles.inputError : null]}
            value={targetText}
            onChangeText={(t) => { setTargetText(t); setTargetError(''); }}
            placeholder="e.g. 7"
            placeholderTextColor={Colors.textMuted}
            keyboardType="number-pad"
            returnKeyType="done"
          />
          {!!targetError && <Text style={styles.errorText}>{targetError}</Text>}
        </>
      )}

      <Text style={[styles.label, { marginTop: Spacing.md }]}>Presets</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.presets}>
        {PRESETS[algorithm].map((preset) => (
          <TouchableOpacity
            key={preset.label}
            style={styles.chip}
            onPress={() => applyPreset(preset)}
          >
            <Text style={styles.chipText}>{preset.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={[styles.button, !isValid && styles.buttonDisabled]}
        onPress={handleVisualize}
        disabled={!isValid}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Visualize</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightSemibold,
    marginBottom: Spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    color: Colors.textPrimary,
    fontSize: Typography.fontSizeMD,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  inputError: {
    borderColor: Colors.red,
  },
  errorText: {
    color: Colors.red,
    fontSize: Typography.fontSizeSM,
    marginTop: Spacing.xs,
  },
  presets: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  chip: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightMedium,
  },
  button: {
    backgroundColor: Colors.blue,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#fff',
    fontSize: Typography.fontSizeMD,
    fontWeight: Typography.fontWeightBold,
    letterSpacing: 0.5,
  },
});
