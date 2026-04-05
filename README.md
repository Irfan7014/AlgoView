# AlgoView

A React Native iOS app that visually demonstrates how classic computer algorithms work — step by step, with smooth animations. Built with Expo and Claude.

---

## Algorithms

| Algorithm | Category | Time Complexity |
|---|---|---|
| Binary Search | Search | O(log n) |
| Linear Search | Search | O(n) |
| Bubble Sort | Sort | O(n²) |
| Merge Sort | Sort | O(n log n) |

---

## How It Works

1. **Pick an algorithm** from the home screen grid
2. **Enter your input** — type a comma-separated array (e.g. `5, 3, 8, 1, 9`) and, for search algorithms, a target value
3. **Tap Visualize** to generate the step-by-step animation
4. **Use the playback controls** to step through the algorithm at your own pace

### Playback Controls

| Button | Action |
|---|---|
| ▶ / ⏸ | Play / Pause auto-playback |
| ⏩ / ⏪ | Step forward / backward one step |
| ⏮ | Reset to the beginning |
| ⏭ | Jump to the end |
| Slow / Normal / Fast | Change playback speed (1000ms / 500ms / 150ms per step) |

### Visual Language

| Color | Meaning |
|---|---|
| 🟣 Neutral grey | Untouched element |
| 🟡 Amber | Currently active / being compared |
| 🟢 Green | Found / sorted into final position |
| 🔴 Red | Eliminated from search space |
| 🔵 Blue | LOW pointer (binary search) |

### Algorithm-specific views

- **Binary Search** — elements rendered as boxes; LOW, MID, HIGH pointer labels animate below them as the search space narrows
- **Linear Search** — boxes highlight one-by-one left to right; a progress bar shows how many elements have been checked
- **Bubble Sort** — proportional vertical bars; adjacent comparisons turn amber, swaps animate, sorted bars lock green from the right
- **Merge Sort** — a depth-row tree shows each recursive split level; merging subarrays animate into the parent row

---

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Expo Go](https://apps.apple.com/app/expo-go/id982107779) app on a physical iPhone **or** Xcode with iOS Simulator installed
- npm or yarn

---

## Running the App

```bash
# 1. Clone the repo
git clone <repo-url>
cd AlgoView

# 2. Navigate into the React Native project
cd AlgoView

# 3. Install dependencies
npm install

# 4. Start the Expo development server
npx expo start --ios
```

This opens the app directly in the iOS Simulator. To run on a physical device, scan the QR code shown in the terminal with the Expo Go app.

### Running on a physical device

```bash
npx expo start
# Scan the QR code with Expo Go (iOS camera or Expo Go scanner)
```

---

## Project Structure

```
AlgoView/
├── App.tsx                        # Entry point — gesture handler + navigation root
└── src/
    ├── algorithms/
    │   ├── types.ts               # Shared Step types and ElementState enum
    │   ├── linearSearch.ts        # Linear search step generator
    │   ├── binarySearch.ts        # Binary search step generator
    │   ├── bubbleSort.ts          # Bubble sort step generator
    │   └── mergeSort.ts           # Merge sort step generator
    ├── components/
    │   ├── InputPanel.tsx         # Array + target input with presets & validation
    │   ├── PlaybackControls.tsx   # Play/pause/step/speed controls
    │   ├── SearchBar.tsx          # Animated element boxes for search
    │   ├── BinarySearchPointers.tsx  # LOW / MID / HIGH pointer overlay
    │   ├── LinearSearchProgress.tsx  # Scan progress bar
    │   ├── SortBars.tsx           # Animated proportional bars for sorting
    │   ├── MergeSortTree.tsx      # Depth-row tree for merge sort
    │   ├── ResultBanner.tsx       # Found / Not Found / Sorted result card
    │   └── GlassCard.tsx          # Reusable blurred card component
    ├── navigation/
    │   ├── AppNavigator.tsx       # React Navigation stack
    │   └── types.ts               # Navigation param types
    ├── screens/
    │   ├── HomeScreen.tsx         # Algorithm picker grid
    │   └── VisualizerScreen.tsx   # Main visualization screen
    ├── store/
    │   └── visualizerStore.ts     # Zustand store — playback state & controls
    └── theme/
        ├── colors.ts              # Color palette
        └── index.ts               # Typography, spacing, border radii
```

---

## Tech Stack

| Library | Purpose |
|---|---|
| Expo (SDK 54, managed) | iOS build tooling |
| React Native | UI framework |
| React Native Reanimated v4 | Smooth UI-thread animations |
| React Native Gesture Handler | Touch interaction |
| React Navigation (Native Stack) | Screen routing |
| Zustand | Lightweight state management |
| expo-linear-gradient | Gradient header & card backgrounds |
| expo-blur | Glassmorphism card effect |
| expo-haptics | Haptic feedback on result |
