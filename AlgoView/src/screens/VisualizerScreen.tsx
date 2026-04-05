import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList, AlgorithmType } from '../navigation/types';
import { useVisualizerStore } from '../store/visualizerStore';
import { linearSearch } from '../algorithms/linearSearch';
import { binarySearch } from '../algorithms/binarySearch';
import { bubbleSort } from '../algorithms/bubbleSort';
import { mergeSort } from '../algorithms/mergeSort';
import { SearchStep, SortStep, MergeSortStep } from '../algorithms/types';
import { InputPanel } from '../components/InputPanel';
import { PlaybackControls } from '../components/PlaybackControls';
import { SearchBar } from '../components/SearchBar';
import { BinarySearchPointers } from '../components/BinarySearchPointers';
import { LinearSearchProgress } from '../components/LinearSearchProgress';
import { SortBars } from '../components/SortBars';
import { MergeSortTree } from '../components/MergeSortTree';
import { ResultBanner } from '../components/ResultBanner';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

type VisualizerRouteProp = RouteProp<RootStackParamList, 'Visualizer'>;

const ALGO_META: Record<AlgorithmType, { title: string; color: string }> = {
  'binary-search': { title: 'Binary Search', color: Colors.binarySearch },
  'linear-search': { title: 'Linear Search', color: Colors.linearSearch },
  'bubble-sort': { title: 'Bubble Sort', color: Colors.bubbleSort },
  'merge-sort': { title: 'Merge Sort', color: Colors.mergeSort },
};

export function VisualizerScreen() {
  const route = useRoute<VisualizerRouteProp>();
  const navigation = useNavigation();
  const { algorithm } = route.params;
  const meta = ALGO_META[algorithm];

  const { steps, currentStep, setSteps, reset } = useVisualizerStore();
  const [hasStarted, setHasStarted] = useState(false);
  const prevResultRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    navigation.setOptions({ title: meta.title });
  }, []);

  // Auto-stop and haptic on result
  const currentStepData = steps[currentStep];
  const result = currentStepData ? (currentStepData as any).result : undefined;

  useEffect(() => {
    if (result && result !== prevResultRef.current) {
      prevResultRef.current = result;
      useVisualizerStore.getState().pause();
      if (result === 'found' || result === 'sorted') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else if (result === 'not-found') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    }
  }, [result]);

  const handleVisualize = useCallback(
    (arr: number[], target?: number) => {
      let generatedSteps;

      if (algorithm === 'linear-search') {
        generatedSteps = linearSearch(arr, target!);
      } else if (algorithm === 'binary-search') {
        const sorted = [...arr].sort((a, b) => a - b);
        const wasUnsorted = arr.some((v, i) => v !== sorted[i]);
        if (wasUnsorted) {
          Alert.alert('Array Sorted', 'Array has been sorted for binary search.');
        }
        generatedSteps = binarySearch(sorted, target!);
      } else if (algorithm === 'bubble-sort') {
        generatedSteps = bubbleSort(arr);
      } else {
        generatedSteps = mergeSort(arr);
      }

      setSteps(generatedSteps);
      prevResultRef.current = undefined;
      setHasStarted(true);
    },
    [algorithm, setSteps]
  );

  const handleTryAgain = useCallback(() => {
    reset();
    setHasStarted(false);
    prevResultRef.current = undefined;
  }, [reset]);

  const renderVisualization = () => {
    if (!hasStarted || steps.length === 0) return null;
    const step = steps[currentStep];

    if (step.kind === 'search') {
      const searchStep = step as SearchStep;
      return (
        <View>
          <SearchBar elements={searchStep.elements} />
          {algorithm === 'binary-search' && searchStep.low !== undefined && (
            <BinarySearchPointers step={searchStep} elementCount={searchStep.elements.length} />
          )}
          {algorithm === 'linear-search' && (
            <LinearSearchProgress
              checked={searchStep.checkedCount ?? 0}
              total={searchStep.elements.length}
            />
          )}
        </View>
      );
    }

    if (step.kind === 'sort') {
      const sortStep = step as SortStep;
      return (
        <View>
          <SortBars elements={sortStep.elements} />
          {algorithm === 'bubble-sort' && sortStep.passNumber !== undefined && (
            <Text style={styles.passLabel}>Pass {sortStep.passNumber}</Text>
          )}
        </View>
      );
    }

    if (step.kind === 'merge-sort') {
      const mergeStep = step as MergeSortStep;
      return <MergeSortTree rows={mergeStep.rows} />;
    }

    return null;
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView style={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={[styles.accentBar, { backgroundColor: meta.color }]} />

        {!hasStarted && (
          <View style={styles.section}>
            <InputPanel algorithm={algorithm} onVisualize={handleVisualize} />
          </View>
        )}

        {hasStarted && (
          <>
            <View style={styles.vizContainer}>{renderVisualization()}</View>

            {result && (
              <ResultBanner
                result={result}
                detail={
                  result === 'found'
                    ? `Found at index ${(currentStepData as SearchStep).foundIndex}`
                    : result === 'not-found'
                    ? 'Element is not in the array.'
                    : undefined
                }
                onTryAgain={handleTryAgain}
              />
            )}

            <View style={styles.section}>
              <PlaybackControls />
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  accentBar: {
    height: 3,
    borderRadius: BorderRadius.full,
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  section: {
    marginVertical: Spacing.sm,
  },
  vizContainer: {
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  passLabel: {
    color: Colors.amber,
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightBold,
    textAlign: 'center',
    paddingBottom: Spacing.sm,
    letterSpacing: 0.5,
  },
});
