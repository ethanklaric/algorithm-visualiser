export type ArrayStep = { line: number } & (
  | { type: "compare"; i: number; j: number }
  | { type: "swap"; i: number; j: number }
  | { type: "sorted"; i: number }
  | { type: "write"; i: number; value: number }
  | { type: "done"; found?: number }
);

export type ArrayState = {
  values: readonly number[];
  comparing: readonly number[];
  sorted: readonly number[];
};

export type ArrayAlgorithm = {
  name: string;
  pseudocode: readonly string[];
  run: (input: readonly number[], target?: number) => Generator<ArrayStep>;
};
