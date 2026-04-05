## ADDED Requirements

### Requirement: Array input field
The input screen SHALL provide a text field where users can enter comma-separated integers to define the array.

#### Scenario: Valid array entered
- **WHEN** user types "3, 1, 4, 1, 5" and submits
- **THEN** the app parses it into [3, 1, 4, 1, 5] and enables the Visualize button

#### Scenario: Invalid input rejected
- **WHEN** user enters non-numeric characters (e.g., "a, b, c")
- **THEN** the input field shows an inline error "Please enter numbers only" and the Visualize button remains disabled

### Requirement: Target value input for search algorithms
For binary search and linear search, the input screen SHALL include a second field for the target value.

#### Scenario: Target field shown for search
- **WHEN** user navigates to Binary Search or Linear Search
- **THEN** a "Target Value" field is shown alongside the array field

#### Scenario: Target field hidden for sort
- **WHEN** user navigates to Bubble Sort or Merge Sort
- **THEN** no target field is shown

### Requirement: Array size limit
The app SHALL limit array input to 20 elements for sorting algorithms and 50 elements for search algorithms. If exceeded, an inline warning SHALL be shown and excess elements SHALL be trimmed.

#### Scenario: Oversized input trimmed
- **WHEN** user enters more than 20 elements for a sorting algorithm
- **THEN** the app trims to 20, shows a toast "Trimmed to 20 elements for performance", and proceeds

### Requirement: Preset examples
The input screen SHALL offer at least three preset example arrays per algorithm (e.g., Small, Medium, Random).

#### Scenario: User selects preset
- **WHEN** user taps a preset chip (e.g., "Random 10")
- **THEN** the array field populates with a predefined or randomly generated array of that size

### Requirement: Input validation before visualization
The Visualize button SHALL be disabled until valid input is provided.

#### Scenario: Visualize enabled on valid input
- **WHEN** the array field contains at least 2 valid integers (and target is set for search)
- **THEN** the Visualize button becomes active and tappable
