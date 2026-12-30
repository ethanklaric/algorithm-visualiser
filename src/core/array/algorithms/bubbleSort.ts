import type { ArrayAlgorithm } from "../types";

export const bubbleSort: ArrayAlgorithm = {
  name: "Bubble sort",
  pseudocode: [
    "for end from last index down to 1",
    "  for i from 0 to end - 1",
    "    compare a[i] and a[i + 1]",
    "    if a[i] > a[i + 1], swap them",
    "  mark a[end] as sorted",
    "mark a[0] as sorted",
  ],
  *run(input) {
    const a = [...input];

    for (let end = a.length - 1; end > 0; end--) {
      for (let i = 0; i < end; i++) {
        yield { type: "compare", i, j: i + 1, line: 2 };
        if (a[i]! > a[i + 1]!) {
          [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
          yield { type: "swap", i, j: i + 1, line: 3 };
        }
      }
      yield { type: "sorted", i: end, line: 4 };
    }

    yield { type: "sorted", i: 0, line: 5 };
    yield { type: "done", line: 5 };
  },
};
