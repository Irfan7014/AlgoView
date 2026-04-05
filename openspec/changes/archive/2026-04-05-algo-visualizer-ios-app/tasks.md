## 1. Project Bootstrap

- [x] 1.1 Initialize Expo managed TypeScript project: `npx create-expo-app AlgoView --template blank-typescript`
- [x] 1.2 Install dependencies: `react-native-reanimated`, `react-native-gesture-handler`, `@react-navigation/native`, `@react-navigation/stack`, `zustand`
- [x] 1.3 Configure `app.json` to target iOS only (set `platforms: ["ios"]`)
- [x] 1.4 Configure Babel plugin for Reanimated (`babel-plugin-react-native-worklets-core`)
- [x] 1.5 Set up project folder structure: `src/algorithms/`, `src/components/`, `src/screens/`, `src/store/`, `src/theme/`

## 2. Theme & Design System

- [x] 2.1 Define color constants in `src/theme/colors.ts` (background `#0F0F1A`, neutral `#3A3A5C`, amber `#F59E0B`, green `#10B981`, red `#EF4444`, blue `#3B82F6`)
- [x] 2.2 Define typography and spacing constants in `src/theme/index.ts`
- [x] 2.3 Create reusable `GlassCard` component with blurred background and subtle border

## 3. Navigation

- [x] 3.1 Set up React Navigation stack with `HomeScreen` and `VisualizerScreen`
- [x] 3.2 Configure navigation types in `src/navigation/types.ts`

## 4. Home Screen

- [x] 4.1 Build `HomeScreen` with a grid of four algorithm cards (Binary Search, Linear Search, Bubble Sort, Merge Sort)
- [x] 4.2 Each card shows algorithm name, category (Search/Sort), and a short description
- [x] 4.3 Add animated press feedback (scale) on card tap using Reanimated
- [x] 4.4 Add gradient header with app name "AlgoView"

## 5. Algorithm Logic

- [x] 5.1 Implement `linearSearch(arr, target)` → returns `Step[]` array in `src/algorithms/linearSearch.ts`
- [x] 5.2 Implement `binarySearch(arr, target)` → returns `Step[]` array in `src/algorithms/binarySearch.ts`
- [x] 5.3 Implement `bubbleSort(arr)` → returns `Step[]` array in `src/algorithms/bubbleSort.ts`
- [x] 5.4 Implement `mergeSort(arr)` → returns `Step[]` array in `src/algorithms/mergeSort.ts`
- [x] 5.5 Define shared `Step` type and element state enum (`NEUTRAL`, `ACTIVE`, `COMPARING`, `FOUND`, `SORTED`, `ELIMINATED`) in `src/algorithms/types.ts`

## 6. Visualizer State (Zustand)

- [x] 6.1 Create `useVisualizerStore` in `src/store/visualizerStore.ts` with: `steps`, `currentStep`, `isPlaying`, `speed`
- [x] 6.2 Implement actions: `setSteps`, `play`, `pause`, `stepForward`, `stepBack`, `reset`, `setSpeed`
- [x] 6.3 Implement auto-play timer logic in the store using `setInterval` driven by `speed`

## 7. User Input Screen

- [x] 7.1 Build `InputPanel` component with comma-separated array text field
- [x] 7.2 Add target value field that conditionally renders for search algorithms
- [x] 7.3 Implement input validation (numbers only, min 2 elements) with inline error messages
- [x] 7.4 Implement array size trimming with toast notification (20 for sort, 50 for search)
- [x] 7.5 Add preset chips (Small / Medium / Random) that auto-populate the array field
- [x] 7.6 Disable Visualize button until input is valid; enable on valid state

## 8. Visualizer Controls Component

- [x] 8.1 Build `PlaybackControls` component with Play/Pause, Step Back, Step Forward, Reset buttons
- [x] 8.2 Add speed selector with Slow / Normal / Fast buttons
- [x] 8.3 Add step counter label "Step X of Y"
- [x] 8.4 Add step description label below controls
- [x] 8.5 Connect all controls to `useVisualizerStore` actions

## 9. Search Visualizer Components

- [x] 9.1 Build `SearchBar` component — renders array elements as labeled boxes with color state mapping
- [x] 9.2 Animate active element scale-up using Reanimated `withSpring`
- [x] 9.3 Build `BinarySearchPointers` overlay — shows LOW / MID / HIGH labels with animated position updates
- [x] 9.4 Build `LinearSearchProgress` bar showing scan progress (checked / total)
- [x] 9.5 Build `VisualizerScreen` for search algorithms composing `InputPanel`, `SearchBar`, pointers/progress, and `PlaybackControls`

## 10. Sorting Visualizer Components

- [x] 10.1 Build `SortBars` component — renders array as proportional vertical bars with color state mapping
- [x] 10.2 Animate bar swaps using Reanimated `withTiming` x-translation
- [x] 10.3 Add pass counter label to Bubble Sort visualizer
- [x] 10.4 Build `MergeSortTree` component — renders multi-row layout for split/merge depth levels
- [x] 10.5 Animate merge sort element placement with slide animation into result row
- [x] 10.6 Build `VisualizerScreen` for sorting algorithms composing `InputPanel`, bars/tree, and `PlaybackControls`

## 11. Result Summary

- [x] 11.1 Build `ResultBanner` component shown at final step (found/not found/sorted message)
- [x] 11.2 Auto-stop playback when final step is reached
- [x] 11.3 Add "Try Again" button on result banner to reset and re-input

## 12. Binary Search Auto-Sort

- [x] 12.1 Auto-sort input array before running binary search visualization
- [x] 12.2 Show informational toast "Array sorted for binary search" when auto-sort occurs

## 13. Polish & Testing

- [ ] 13.1 Test all four algorithms on iOS Simulator with various inputs (found, not found, edge cases)
- [ ] 13.2 Verify animation smoothness at all three speed settings
- [ ] 13.3 Verify input validation edge cases (empty, single element, non-numeric, oversized)
- [x] 13.4 Add haptic feedback on result (success/failure) using `expo-haptics`
- [x] 13.5 Final UI review: consistent spacing, typography, color usage across all screens
