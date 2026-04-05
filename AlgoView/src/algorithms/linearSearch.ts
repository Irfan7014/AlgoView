import { ElementState, SearchStep } from './types';

export function linearSearch(arr: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];

  const makeElements = (highlightIndex: number, checkedUpTo: number, foundAt?: number) =>
    arr.map((value, i) => ({
      value,
      state:
        foundAt === i
          ? ElementState.FOUND
          : i === highlightIndex
          ? ElementState.ACTIVE
          : i < checkedUpTo
          ? ElementState.ELIMINATED
          : ElementState.NEUTRAL,
    }));

  // Initial state
  steps.push({
    kind: 'search',
    elements: arr.map((value) => ({ value, state: ElementState.NEUTRAL })),
    description: `Searching for ${target} in array of ${arr.length} elements.`,
    checkedCount: 0,
  });

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      kind: 'search',
      elements: makeElements(i, i),
      description: `Checking index ${i}: is ${arr[i]} equal to ${target}?`,
      current: i,
      checkedCount: i + 1,
    });

    if (arr[i] === target) {
      steps.push({
        kind: 'search',
        elements: makeElements(-1, i, i),
        description: `Found ${target} at index ${i}!`,
        current: i,
        checkedCount: i + 1,
        result: 'found',
        foundIndex: i,
      });
      return steps;
    }
  }

  steps.push({
    kind: 'search',
    elements: arr.map((value) => ({ value, state: ElementState.ELIMINATED })),
    description: `${target} was not found in the array.`,
    checkedCount: arr.length,
    result: 'not-found',
  });

  return steps;
}
