import { expect, test } from "bun:test";
import { record, stateAt } from "./trace";

test("stateAt clamps positions outside the trace", () => {
  const add = (total: number, step: number) => total + step;
  const trace = record(0, [1, 2, 3], add);

  expect(stateAt(trace, 3000)).toBe(6);
  expect(stateAt(trace, -1)).toBe(0);
});
