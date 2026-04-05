## ADDED Requirements

### Requirement: Linear search on any array
The linear search visualizer SHALL accept an array of integers and a target value, then animate sequential scanning from index 0 to the end.

#### Scenario: Target found
- **WHEN** user provides an array containing the target and starts the visualization
- **THEN** the visualizer highlights each element as it is checked, and on match highlights the found element in green

#### Scenario: Target not found
- **WHEN** user provides an array not containing the target and runs the visualization
- **THEN** the visualizer scans all elements (each lit in amber then dimmed red) and displays "Not Found"

### Requirement: Current element highlight
The currently-checked element SHALL be visually emphasized (larger scale or bright border) to draw attention.

#### Scenario: Active element emphasized
- **WHEN** the visualizer is checking element at index i
- **THEN** that box scales up slightly and shows an amber color; previously checked elements show a muted red

### Requirement: Scan progress indicator
A progress bar or step fraction SHALL show how many elements have been checked versus total.

#### Scenario: Progress updates per step
- **WHEN** user advances to step n
- **THEN** the progress bar fills to n/total proportion
