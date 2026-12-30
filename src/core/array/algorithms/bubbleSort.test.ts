import { expect, test } from "bun:test";
import { randomArray } from "../values";
import { apply, initialState } from "../apply";
import { bubbleSort } from "./bubbleSort";

test("bubble sort sorts array and marks each position", () => {
  const input = randomArray(5);
  let state = initialState(input);

  for (const step of bubbleSort.run(input)) {
    state = apply(state, step);
    console.log(state);
  }

  expect(state.values).toEqual([...input].sort((a, b) => a - b));
  expect(state.sorted).toHaveLength(input.length);
});
