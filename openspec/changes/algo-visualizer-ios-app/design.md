## Context

AlgoView is a greenfield React Native iOS app. There is no existing codebase to migrate. The app runs entirely client-side — no backend, no API calls. All algorithm logic and state is managed in-app. Target: iOS 15+, built with Expo (managed workflow) for rapid iteration and simplified native module handling.

## Goals / Non-Goals

**Goals:**
- Visually animate Binary Search, Linear Search, Bubble Sort, and Merge Sort step-by-step
- Accept user-provided arrays and target values as input
- Smooth, polished animations using React Native Reanimated v3
- Intuitive navigation between algorithms via a home screen
- Step-through controls (play, pause, step forward, reset) and adjustable speed
- Clear color coding: default, active/comparing, found/sorted states

**Non-Goals:**
- Android support (iOS only for now)
- Backend, authentication, or persistent storage
- More than four algorithms in this version
- Code editor or syntax highlighting view
- Accessibility audit (nice-to-have, deferred)

## Decisions

### 1. Expo Managed Workflow over bare React Native CLI
Expo simplifies iOS setup (no Xcode native module linking), ships with Reanimated support via config plugins, and accelerates development. The app has no custom native modules that would require ejecting.

**Alternative considered:** Bare RN CLI — more control but significantly more setup friction for a demo app.

### 2. React Native Reanimated v3 for animations
Reanimated runs animations on the UI thread via worklets, giving smooth 60fps even on complex step animations. Shared values and `useAnimatedStyle` are the primary animation primitives.

**Alternative considered:** React Native Animated API — simpler but JS-thread driven, prone to jank during algorithm steps.

### 3. Algorithm state as a pre-computed step array
Each algorithm (e.g., bubbleSort) runs fully and emits a `Step[]` array capturing the full state at each step. The visualizer then plays through steps, never re-running the algorithm during animation. This separates algorithm logic from rendering cleanly.

**Alternative considered:** Generator functions / async iteration — elegant but harder to seek backwards and to unit test.

### 4. Zustand for state management
Lightweight (no boilerplate), works great for visualizer state (current step index, isPlaying, speed). No Redux/Context overhead needed.

**Alternative considered:** React Context — sufficient but causes unnecessary re-renders across the tree.

### 5. React Navigation (Stack + Bottom Tabs) for routing
Home screen (algorithm picker) → Algorithm detail screen. Bottom tabs if we later add settings or history. Standard, well-supported navigation solution for RN.

### 6. Visual design language
- Dark background (`#0F0F1A`) with vibrant accent palette per algorithm
- Array elements rendered as bars (sorting) or boxes (search)
- Color states: neutral (`#3A3A5C`), active/comparing (`#F59E0B`), found/sorted (`#10B981`), eliminated (`#EF4444`)
- Typography: SF Pro (system) with bold headings
- Cards with subtle glassmorphism (blurred background, border opacity)

## Risks / Trade-offs

- **Merge sort visualization complexity** → Mitigation: represent split/merge phases as separate step types with clearly labeled UI sections; may simplify recursive depth display
- **Performance on large arrays (100+ elements)** → Mitigation: cap input at 20 elements for sorting, 50 for search; warn user if exceeded
- **Expo managed workflow limits** → Mitigation: if a native module is ever needed, eject to bare workflow — but no such need exists in current scope
- **Step array memory for large inputs** → Mitigation: O(n²) worst-case steps for bubble sort capped by input size limit

## Migration Plan

1. Bootstrap Expo project: `npx create-expo-app AlgoView --template blank-typescript`
2. Install dependencies: Reanimated, Gesture Handler, Navigation, Zustand
3. Configure app.json for iOS only
4. Implement in order: home screen → input UI → one algorithm at a time → shared visualizer component
5. Test on iOS Simulator; no deployment/rollback needed for a local dev app

## Open Questions

- Should speed control be a slider (continuous) or preset buttons (Slow/Normal/Fast)? → Defaulting to preset buttons for simplicity; can upgrade to slider later.
- Should the app show pseudocode alongside the visualization? → Out of scope for v1 but worth adding in a follow-up.
