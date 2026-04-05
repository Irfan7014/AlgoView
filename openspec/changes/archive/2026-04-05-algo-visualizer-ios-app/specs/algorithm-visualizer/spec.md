## ADDED Requirements

### Requirement: Step-based playback controls
The visualizer SHALL provide Play, Pause, Step Forward, Step Back, and Reset controls for navigating algorithm steps.

#### Scenario: Play runs animation automatically
- **WHEN** user taps Play
- **THEN** the visualizer advances through steps automatically at the configured speed

#### Scenario: Pause stops animation
- **WHEN** user taps Pause during playback
- **THEN** the visualizer stops at the current step

#### Scenario: Step forward advances one step
- **WHEN** user taps Step Forward while paused
- **THEN** the visualizer advances exactly one step

#### Scenario: Step back goes to previous step
- **WHEN** user taps Step Back while paused and not at step 0
- **THEN** the visualizer retreats exactly one step

#### Scenario: Reset returns to initial state
- **WHEN** user taps Reset
- **THEN** the visualizer returns to step 0 and stops playback

### Requirement: Speed control
The visualizer SHALL offer three playback speeds: Slow, Normal, and Fast.

#### Scenario: User selects speed
- **WHEN** user selects a speed preset
- **THEN** subsequent auto-play uses that speed (Slow: 1000ms/step, Normal: 500ms/step, Fast: 150ms/step)

### Requirement: Step counter display
The visualizer SHALL display the current step index and total step count.

#### Scenario: Step counter updates
- **WHEN** the visualizer advances or retreats a step
- **THEN** the counter label updates to reflect the new step/total

### Requirement: Step description label
Each step SHALL have a human-readable description displayed below the visualization.

#### Scenario: Description shown
- **WHEN** the visualizer is at any step
- **THEN** a label displays a plain-English description of what happened in that step

### Requirement: End-of-algorithm summary
The visualizer SHALL display a result summary when the final step is reached.

#### Scenario: Result shown at end
- **WHEN** the visualizer reaches the last step
- **THEN** a summary overlay or banner shows the algorithm result (element found / not found / array sorted)
