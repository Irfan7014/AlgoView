## ADDED Requirements

### Requirement: Binary search on sorted array
The binary search visualizer SHALL accept a sorted array of integers and a target value, then animate the search showing low, mid, and high pointer positions at each step.

#### Scenario: Target found
- **WHEN** user provides a sorted array containing the target and starts the visualization
- **THEN** the visualizer animates pointer updates and highlights the found element in green at the step where mid equals the target

#### Scenario: Target not found
- **WHEN** user provides a sorted array not containing the target and runs the visualization
- **THEN** the visualizer animates until low > high and displays a "Not Found" result

### Requirement: Pointer visualization
Each array element SHALL be rendered as a labeled box. The low, mid, and high pointer positions SHALL be shown as distinct colored indicators below or above the boxes.

#### Scenario: Pointers rendered at each step
- **WHEN** the visualizer is at any intermediate step
- **THEN** low pointer is shown in blue, high pointer in orange, mid pointer in yellow, and eliminated range boxes are dimmed

### Requirement: Auto-sort input for binary search
If the user provides an unsorted array for binary search, the app SHALL automatically sort it before running the visualization and notify the user.

#### Scenario: Unsorted input auto-corrected
- **WHEN** user inputs an unsorted array and taps Visualize for binary search
- **THEN** the app sorts the array, shows a toast/note "Array sorted for binary search", and proceeds with visualization
