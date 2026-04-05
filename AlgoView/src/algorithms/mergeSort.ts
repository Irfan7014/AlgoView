import { ElementState, MergeSortStep, MergeSortRow, ArrayElement } from './types';

interface MergeSortState {
  // depth -> list of subarrays at that depth
  rows: Map<number, number[][]>;
  maxDepth: number;
}

function buildRows(state: MergeSortState): MergeSortRow[] {
  const result: MergeSortRow[] = [];
  for (let d = 0; d <= state.maxDepth; d++) {
    const subarrays = state.rows.get(d) ?? [];
    result.push({
      depth: d,
      subarrays: subarrays.map((sub) =>
        sub.map((v) => ({ value: v, state: ElementState.NEUTRAL }))
      ),
    });
  }
  return result;
}

function highlightRows(
  state: MergeSortState,
  depth: number,
  indices: number[],
  highlightState: ElementState,
  mergedSubarray?: number[],
  mergedState?: ElementState
): MergeSortRow[] {
  const result: MergeSortRow[] = [];
  for (let d = 0; d <= state.maxDepth; d++) {
    const subarrays = state.rows.get(d) ?? [];
    if (d === depth) {
      result.push({
        depth: d,
        subarrays: subarrays.map((sub, si) => {
          if (indices.includes(si)) {
            return sub.map((v) => ({ value: v, state: highlightState }));
          }
          return sub.map((v) => ({ value: v, state: ElementState.NEUTRAL }));
        }),
      });
    } else if (d === depth - 1 && mergedSubarray !== undefined) {
      // Show the merged result at parent depth
      result.push({
        depth: d,
        subarrays: subarrays.map((sub) => {
          if (
            sub.length === mergedSubarray.length &&
            sub.every((v, i) => v === mergedSubarray[i])
          ) {
            return sub.map((v) => ({ value: v, state: mergedState ?? ElementState.SORTED }));
          }
          return sub.map((v) => ({ value: v, state: ElementState.NEUTRAL }));
        }),
      });
    } else {
      result.push({
        depth: d,
        subarrays: subarrays.map((sub) =>
          sub.map((v) => ({ value: v, state: ElementState.NEUTRAL }))
        ),
      });
    }
  }
  return result;
}

export function mergeSort(input: number[]): MergeSortStep[] {
  const steps: MergeSortStep[] = [];

  // Pre-compute all split/merge states
  const depthRows: Map<number, number[][]> = new Map();
  depthRows.set(0, [input]);
  let maxDepth = 0;

  function split(arr: number[], depth: number) {
    if (arr.length <= 1) return;
    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);
    const nextDepth = depth + 1;
    maxDepth = Math.max(maxDepth, nextDepth);
    const existing = depthRows.get(nextDepth) ?? [];
    existing.push(left, right);
    depthRows.set(nextDepth, existing);
    split(left, nextDepth);
    split(right, nextDepth);
  }

  split(input, 0);

  const state: MergeSortState = { rows: depthRows, maxDepth };

  steps.push({
    kind: 'merge-sort',
    rows: buildRows(state),
    description: `Starting merge sort on [${input.join(', ')}].`,
  });

  // Generate split steps depth by depth
  for (let d = 1; d <= maxDepth; d++) {
    const subarrays = depthRows.get(d) ?? [];
    steps.push({
      kind: 'merge-sort',
      rows: buildRows(state),
      description: `Splitting into ${subarrays.length} subarray(s) at depth ${d}.`,
    });
  }

  // Now simulate merge steps bottom-up
  // We'll do a bottom-up merge and emit steps
  const mergeDepthRows: number[][] = Array.from({ length: maxDepth + 1 }, (_, d) =>
    (depthRows.get(d) ?? []).flat()
  );

  // Build working copy for merge simulation
  const workingRows: Map<number, number[][]> = new Map();
  for (let d = 0; d <= maxDepth; d++) {
    workingRows.set(d, (depthRows.get(d) ?? []).map((s) => [...s]));
  }

  function mergeTwoArrays(a: number[], b: number[]): number[] {
    const result: number[] = [];
    let i = 0,
      j = 0;
    while (i < a.length && j < b.length) {
      if (a[i] <= b[j]) result.push(a[i++]);
      else result.push(b[j++]);
    }
    while (i < a.length) result.push(a[i++]);
    while (j < b.length) result.push(b[j++]);
    return result;
  }

  function emitMergeSteps(depth: number) {
    const subarrays = workingRows.get(depth) ?? [];
    if (subarrays.length < 2) return;

    const merged: number[][] = [];
    for (let i = 0; i < subarrays.length; i += 2) {
      if (i + 1 < subarrays.length) {
        const left = subarrays[i];
        const right = subarrays[i + 1];
        const mergedArr = mergeTwoArrays(left, right);

        // Highlight the two being merged
        const highlightedRows = highlightRows(
          { rows: workingRows, maxDepth },
          depth,
          [i, i + 1],
          ElementState.COMPARING
        );
        steps.push({
          kind: 'merge-sort',
          rows: highlightedRows,
          description: `Merging [${left.join(', ')}] and [${right.join(', ')}] → [${mergedArr.join(', ')}].`,
        });

        merged.push(mergedArr);
      } else {
        merged.push(subarrays[i]);
      }
    }

    // Update parent depth
    const parentDepth = depth - 1;
    workingRows.set(parentDepth, merged);

    const updatedRows = buildRows({ rows: workingRows, maxDepth });
    // Mark merged result as sorted at parent level
    const markedRows: MergeSortRow[] = updatedRows.map((row) => {
      if (row.depth === parentDepth) {
        return {
          ...row,
          subarrays: row.subarrays.map((sub) =>
            sub.map((el) => ({ ...el, state: ElementState.SORTED }))
          ),
        };
      }
      return row;
    });

    steps.push({
      kind: 'merge-sort',
      rows: markedRows,
      description: `Merge complete at depth ${depth}. Result placed at depth ${parentDepth}.`,
    });
  }

  // Emit merge steps from deepest level up
  for (let d = maxDepth; d >= 1; d--) {
    emitMergeSteps(d);
  }

  // Final sorted state
  const sortedArr = [...input].sort((a, b) => a - b);
  steps.push({
    kind: 'merge-sort',
    rows: [
      {
        depth: 0,
        subarrays: [sortedArr.map((v) => ({ value: v, state: ElementState.SORTED }))],
      },
    ],
    description: `Array fully sorted: [${sortedArr.join(', ')}]`,
    result: 'sorted',
  });

  return steps;
}
