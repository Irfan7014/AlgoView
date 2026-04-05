import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useVisualizerStore, Speed } from '../store/visualizerStore';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

const SPEEDS: { label: string; value: Speed }[] = [
  { label: 'Slow', value: 'slow' },
  { label: 'Normal', value: 'normal' },
  { label: 'Fast', value: 'fast' },
];

export function PlaybackControls() {
  const {
    steps,
    currentStep,
    isPlaying,
    speed,
    play,
    pause,
    stepForward,
    stepBack,
    reset,
    setSpeed,
  } = useVisualizerStore();

  const currentStepData = steps[currentStep];
  const description = currentStepData
    ? (currentStepData as any).description ?? ''
    : '';
  const atEnd = currentStep >= steps.length - 1;
  const atStart = currentStep === 0;

  return (
    <View style={styles.container}>
      {/* Step description */}
      <View style={styles.descriptionBox}>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
      </View>

      {/* Step counter */}
      <Text style={styles.counter}>
        Step {steps.length > 0 ? currentStep + 1 : 0} of {steps.length}
      </Text>

      {/* Playback buttons */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.iconButton, atStart && styles.disabled]}
          onPress={reset}
          disabled={atStart}
        >
          <Text style={styles.icon}>⏮</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconButton, atStart && styles.disabled]}
          onPress={stepBack}
          disabled={atStart}
        >
          <Text style={styles.icon}>⏪</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.playButton}
          onPress={isPlaying ? pause : play}
          disabled={atEnd && !isPlaying}
        >
          <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconButton, atEnd && styles.disabled]}
          onPress={stepForward}
          disabled={atEnd}
        >
          <Text style={styles.icon}>⏩</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconButton, atEnd && styles.disabled]}
          onPress={() => {
            // jump to end
            useVisualizerStore.setState({ currentStep: steps.length - 1, isPlaying: false });
          }}
          disabled={atEnd}
        >
          <Text style={styles.icon}>⏭</Text>
        </TouchableOpacity>
      </View>

      {/* Speed selector */}
      <View style={styles.speedRow}>
        {SPEEDS.map((s) => (
          <TouchableOpacity
            key={s.value}
            style={[styles.speedButton, speed === s.value && styles.speedButtonActive]}
            onPress={() => setSpeed(s.value)}
          >
            <Text
              style={[styles.speedText, speed === s.value && styles.speedTextActive]}
            >
              {s.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  descriptionBox: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    minHeight: 52,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  description: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSizeSM,
    lineHeight: 18,
    textAlign: 'center',
  },
  counter: {
    color: Colors.textMuted,
    fontSize: Typography.fontSizeSM,
    textAlign: 'center',
    fontWeight: Typography.fontWeightMedium,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  icon: {
    fontSize: 18,
  },
  disabled: {
    opacity: 0.3,
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontSize: 22,
    color: '#fff',
  },
  speedRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  speedButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  speedButtonActive: {
    backgroundColor: Colors.blueLight,
    borderColor: Colors.blue,
  },
  speedText: {
    color: Colors.textMuted,
    fontSize: Typography.fontSizeSM,
    fontWeight: Typography.fontWeightMedium,
  },
  speedTextActive: {
    color: Colors.blue,
  },
});
