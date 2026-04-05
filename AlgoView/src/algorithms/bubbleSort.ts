import { ElementState, SortStep } from './types';

export function bubbleSort(input: number[]): SortStep[] {
  const steps: SortStep[] = [];
  const arr = [...input];
  const n = arr.length;
  const sortedFrom = n; // tracks how many from the end are sorted

  const makeElements = (comparingA: number, comparingB: number, sortedBoundary: number) =>
    arr.map((value, i) => ({
      value,
      state:
        i >= sortedBoundary
          ? ElementState.SORTED
          : i === comparingA || i === comparingB
          ? ElementState.COMPARING
          : ElementState.NEUTRAL,
    }));

  steps.push({
    kind: 'sort',
    elements: arr.map((v) => ({ value: v, state: ElementState.NEUTRAL })),
    description: `Starting bubble sort on ${n} elements.`,
    passNumber: 0,
  });

  for (let pass = 0; pass < n - 1; pass++) {
    let swapped = false;
    const boundary = n - pass;

    for (let j = 0; j < boundary - 1; j++) {
      // Comparison step
      steps.push({
        kind: 'sort',
        elements: makeElements(j, j + 1, boundary),
        description: `Pass ${pass + 1}: Comparing ${arr[j]} and ${arr[j + 1]}.`,
        comparingIndices: [j, j + 1],
        passNumber: pass + 1,
      });

      if (arr[j] > arr[j + 1]) {
        // Swap
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        steps.push({
          kind: 'sort',
          elements: makeElements(j, j + 1, boundary),
          description: `Swapping ${arr[j + 1]} and ${arr[j]}.`,
          swappingIndices: [j, j + 1],
          passNumber: pass + 1,
        });
      }
    }

    // Mark newly sorted element
    steps.push({
      kind: 'sort',
      elements: arr.map((value, i) => ({
        value,
        state: i >= boundary - 1 ? ElementState.SORTED : ElementState.NEUTRAL,
      })),
      description: `Pass ${pass + 1} complete. ${arr[boundary - 1]} is in its final position.`,
      passNumber: pass + 1,
    });

    if (!swapped) break;
  }

  steps.push({
    kind: 'sort',
    elements: arr.map((v) => ({ value: v, state: ElementState.SORTED })),
    description: 'Array is fully sorted!',
    result: 'sorted',
  });

  return steps;
}
