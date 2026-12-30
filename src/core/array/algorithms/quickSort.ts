import type { ArrayAlgorithm, ArrayStep } from "../types";

function* sortRange(arr: number[], s: number, e: number): Generator<ArrayStep> {
  if (e - s + 1 <= 1) {
    if (s === e) yield { type: "sorted", i: s, line: 0 };
    return;
  }

  const pivot = arr[e]!;
  let left = s;

  // partition elements < pivot on left side
  for (let i = s; i < e; i++) {
    if (arr[i]! < pivot) {
      if (i !== left) {
        [arr[left], arr[i]] = [arr[i]!, arr[left]!];
        yield { type: "swap", i: left, j: i, line: 4 };
      }
      left++;
    }
  }

  // move pivot between left + right sides
  if (left !== e) {
    [arr[left], arr[e]] = [arr[e]!, arr[left]!];
    yield { type: "swap", i: left, j: e, line: 6 };
  }
  yield { type: "sorted", i: left, line: 6 };

  // quicksort left side
  yield* sortRange(arr, s, left - 1);

  // quicksort right side
  yield* sortRange(arr, left + 1, e);
}

export const quickSort: ArrayAlgorithm = {
  name: "Quick sort",
  pseudocode: [
    "a range of one item is already sorted",
    "pivot = last item in the range",
    "for each other item in the range",
    "  compare it with the pivot",
    "  if smaller, swap it to the left side",
    "move the pivot between the two sides",
    "mark the pivot as sorted",
    "sort the left side, then the right side",
  ],
  *run(input) {
    const arr = [...input];
    yield* sortRange(arr, 0, arr.length - 1);
    yield { type: "done", line: 7 };
  },
};
