## Why

Students and developers struggle to intuitively understand how classic computer algorithms work — seeing only code doesn't build mental models. A visual, interactive iOS app makes abstract algorithms tangible by animating each step in real time.

## What Changes

- Introduce a new React Native iOS app (AlgoView) from scratch
- Implement four algorithm visualizers: Binary Search, Linear Search, Bubble Sort, Merge Sort
- Users can input custom arrays/numbers and watch step-by-step animated walkthroughs
- Polished, modern UI/UX with smooth animations and clear visual language

## Capabilities

### New Capabilities

- `algorithm-visualizer`: Core visualization engine that animates algorithm steps on user-provided data, with controls for speed, step navigation, and result highlighting
- `binary-search`: Interactive binary search visualizer — user inputs a sorted array and target; app highlights low/mid/high pointers at each step
- `linear-search`: Interactive linear search visualizer — user inputs an array and target; app scans elements sequentially, highlighting current element
- `bubble-sort`: Interactive bubble sort visualizer — user inputs an array; app animates comparisons and swaps with color-coded bars
- `merge-sort`: Interactive merge sort visualizer — user inputs an array; app shows recursive splitting and merging phases with animated transitions
- `user-input`: Input UI for entering custom arrays and target values, with validation and presets

### Modified Capabilities

## Impact

- New React Native project bootstrapped with Expo or RN CLI (iOS target)
- Dependencies: React Native Reanimated, React Native Gesture Handler, React Navigation
- No backend required — all algorithm logic runs client-side
- New directory structure under project root for the RN app
