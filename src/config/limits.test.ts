import { expect, test } from "bun:test";
import { ARRAY_SIZE, ARRAY_VALUE } from "./limits";

test("limits are consistent", () => {
  for (const { min, max, default: initial } of [ARRAY_SIZE]) {
    expect(min).toBeGreaterThanOrEqual(1);
    expect(initial).toBeGreaterThanOrEqual(min);
    expect(initial).toBeLessThanOrEqual(max);
  }

  expect(ARRAY_VALUE.min).toBeGreaterThanOrEqual(1);
  expect(ARRAY_VALUE.max).toBeGreaterThan(ARRAY_VALUE.min);
});
