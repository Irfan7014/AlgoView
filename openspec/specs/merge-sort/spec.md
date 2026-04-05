## ADDED Requirements

### Requirement: Merge sort split and merge visualization
The merge sort visualizer SHALL animate the recursive splitting of the array into subarrays and the merging of sorted subarrays, displayed in a multi-row layout showing depth levels.

#### Scenario: Split phase shown
- **WHEN** the visualizer is in a split step
- **THEN** the array visually divides into two halves, laid out on a new row below, with a connecting line animation

#### Scenario: Merge phase shown
- **WHEN** the visualizer is in a merge step
- **THEN** elements from two sorted subarrays are moved into a merged result row with a smooth translation animation; elements are color-coded by subarray origin

### Requirement: Depth level layout
Each recursive depth level SHALL be displayed as a horizontal row, with the original array at the top and sorted result at the bottom.

#### Scenario: Multiple depth rows rendered
- **WHEN** the algorithm reaches depth d
- **THEN** d+1 rows are visible, each showing the subarrays at that level

### Requirement: Comparison and placement highlight
During the merge step, when two elements are being compared, both SHALL be highlighted; the element selected for placement SHALL animate into the result row.

#### Scenario: Element placed
- **WHEN** an element is selected during merging
- **THEN** it animates (slides) into the merged result position and turns green

### Requirement: Final sorted array display
When all merges are complete, the final sorted array SHALL be shown at the top level in green.

#### Scenario: Sort complete
- **WHEN** the last merge step completes
- **THEN** the root row shows all elements green and a "Sorted!" banner appears
