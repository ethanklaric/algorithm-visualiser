import type { ArrayAlgorithm, ArrayStep } from "../types";

function* sortRange(arr: number[], l: number, r: number): Generator<ArrayStep> {
  if (l < r) {
    const m = Math.floor((l + r) / 2);
    yield* sortRange(arr, l, m);
    yield* sortRange(arr, m + 1, r);
    yield* merge(arr, l, m, r);
  }
}

function* merge(
  arr: number[],
  l: number,
  m: number,
  r: number,
): Generator<ArrayStep> {
  // create temp arrays for l + r elements
  const L = arr.slice(l, m + 1);
  const R = arr.slice(m + 1, r + 1);
  const isFinalMerge = l === 0 && r === arr.length - 1;

  // initial indexes for subarrays
  let i = 0;
  let j = 0;
  for (let k = l; k <= r; k++) {
    if (i < L.length && j < R.length) {
      yield { type: "compare", i: k, j: m + 1 + j, line: 3 };
    }
    const takeLeft = j >= R.length || (i < L.length && L[i]! <= R[j]!);
    const value = takeLeft ? L[i++]! : R[j++]!;

    arr[k] = value;
    yield { type: "write", i: k, value, line: 4 };

    if (isFinalMerge) yield { type: "sorted", i: k, line: 5 };
  }
}

export const mergeSort: ArrayAlgorithm = {
  name: "Merge sort",
  pseudocode: [
    "split the range in half",
    "sort each half",
    "while the range is not filled",
    "  compare the next item from each half",
    "  write the smaller one into the range",
    "in the final merge, mark it as sorted",
  ],
  *run(input) {
    const arr = [...input];
    yield* sortRange(arr, 0, arr.length - 1);
    yield { type: "done", line: 5 };
  },
};
