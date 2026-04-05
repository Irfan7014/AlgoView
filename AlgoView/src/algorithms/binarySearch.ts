import { ElementState, SearchStep } from './types';

export function binarySearch(sortedArr: number[], target: number): SearchStep[] {
  const steps: SearchStep[] = [];

  const makeElements = (low: number, mid: number, high: number, foundAt?: number) =>
    sortedArr.map((value, i) => ({
      value,
      state:
        foundAt === i
          ? ElementState.FOUND
          : i === mid
          ? ElementState.ACTIVE
          : i < low || i > high
          ? ElementState.ELIMINATED
          : i === low || i === high
          ? ElementState.COMPARING
          : ElementState.NEUTRAL,
    }));

  steps.push({
    kind: 'search',
    elements: sortedArr.map((v) => ({ value: v, state: ElementState.NEUTRAL })),
    description: `Binary searching for ${target}. Array has ${sortedArr.length} elements.`,
    low: 0,
    high: sortedArr.length - 1,
  });

  let low = 0;
  let high = sortedArr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    steps.push({
      kind: 'search',
      elements: makeElements(low, mid, high),
      description: `low=${low}, high=${high} → mid=${mid}. Checking ${sortedArr[mid]}.`,
      low,
      mid,
      high,
    });

    if (sortedArr[mid] === target) {
      steps.push({
        kind: 'search',
        elements: makeElements(low, mid, high, mid),
        description: `Found ${target} at index ${mid}!`,
        low,
        mid,
        high,
        result: 'found',
        foundIndex: mid,
      });
      return steps;
    } else if (sortedArr[mid] < target) {
      steps.push({
        kind: 'search',
        elements: makeElements(low, mid, high),
        description: `${sortedArr[mid]} < ${target}, search right half. New low = ${mid + 1}.`,
        low,
        mid,
        high,
      });
      low = mid + 1;
    } else {
      steps.push({
        kind: 'search',
        elements: makeElements(low, mid, high),
        description: `${sortedArr[mid]} > ${target}, search left half. New high = ${mid - 1}.`,
        low,
        mid,
        high,
      });
      high = mid - 1;
    }
  }

  steps.push({
    kind: 'search',
    elements: sortedArr.map((v) => ({ value: v, state: ElementState.ELIMINATED })),
    description: `${target} was not found. Search space exhausted.`,
    low,
    high,
    result: 'not-found',
  });

  return steps;
}
