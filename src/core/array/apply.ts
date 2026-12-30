import type { ArrayState, ArrayStep } from "./types";

export function initialState(values: readonly number[]): ArrayState {
  return { values, comparing: [], sorted: [] };
}

export function apply(state: ArrayState, step: ArrayStep): ArrayState {
  switch (step.type) {
    case "compare":
      return { ...state, comparing: [step.i, step.j] };

    case "swap": {
      const values = [...state.values];
      [values[step.i], values[step.j]] = [values[step.j]!, values[step.i]!];
      return { ...state, values, comparing: [step.i, step.j] };
    }

    case "sorted":
      return { ...state, comparing: [], sorted: [...state.sorted, step.i] };

    case "write": {
      const values = [...state.values];
      values[step.i] = step.value;
      return { ...state, values, comparing: [step.i] };
    }

    case "done":
      return { ...state, comparing: [] };
  }
}
