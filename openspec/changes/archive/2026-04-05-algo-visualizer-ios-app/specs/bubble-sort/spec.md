## ADDED Requirements

### Requirement: Bubble sort bar visualization
The bubble sort visualizer SHALL render the array as vertical bars proportional to element value, and animate comparison and swap operations between adjacent elements.

#### Scenario: Comparison highlighted
- **WHEN** two adjacent elements are being compared at step n
- **THEN** both bars turn amber/yellow to indicate active comparison

#### Scenario: Swap animated
- **WHEN** a swap occurs at step n
- **THEN** the two bars smoothly exchange positions with a translation animation and briefly flash red

#### Scenario: Sorted element locked in
- **WHEN** an element reaches its final sorted position
- **THEN** it turns green and no longer participates in subsequent comparisons

### Requirement: Pass counter
The visualizer SHALL display the current pass number (outer loop iteration) prominently.

#### Scenario: Pass label updates
- **WHEN** a new outer loop pass begins
- **THEN** the pass counter label increments

### Requirement: Array sorted result
When all elements are green (sorted), the visualizer SHALL display "Array Sorted!" and stop playback.

#### Scenario: Sorted state shown
- **WHEN** final step is reached
- **THEN** all bars are green, a success banner shows "Array Sorted!", and playback stops automatically
