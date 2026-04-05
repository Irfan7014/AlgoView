export enum ElementState {
  NEUTRAL = 'NEUTRAL',
  ACTIVE = 'ACTIVE',
  COMPARING = 'COMPARING',
  FOUND = 'FOUND',
  SORTED = 'SORTED',
  ELIMINATED = 'ELIMINATED',
}

export interface ArrayElement {
  value: number;
  state: ElementState;
}

// Search-specific step
export interface SearchStep {
  kind: 'search';
  elements: ArrayElement[];
  description: string;
  low?: number;   // binary search
  mid?: number;   // binary search
  high?: number;  // binary search
  current?: number; // linear search
  checkedCount?: number; // linear search
  result?: 'found' | 'not-found';
  foundIndex?: number;
}

// Sort-specific step
export interface SortStep {
  kind: 'sort';
  elements: ArrayElement[];
  description: string;
  comparingIndices?: [number, number];
  swappingIndices?: [number, number];
  passNumber?: number;
  result?: 'sorted';
}

// Merge sort step with depth layout
export interface MergeSortStep {
  kind: 'merge-sort';
  rows: MergeSortRow[];
  description: string;
  result?: 'sorted';
}

export interface MergeSortRow {
  depth: number;
  subarrays: ArrayElement[][];
}

export type Step = SearchStep | SortStep | MergeSortStep;
