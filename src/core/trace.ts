import { CHECKPOINT_INTERVAL } from "../config/limits";

export type Trace<State, Step> = {
  steps: readonly Step[];
  checkpoints: readonly State[];
  apply: (state: State, step: Step) => State;
};

export function record<State, Step>(
  initial: State,
  source: Iterable<Step>,
  apply: (state: State, step: Step) => State,
): Trace<State, Step> {
  const steps = [...source];
  const checkpoints = [initial];
  let state = initial;

  steps.forEach((step, index) => {
    state = apply(state, step);
    if ((index + 1) % CHECKPOINT_INTERVAL === 0) checkpoints.push(state);
  });

  return { steps, checkpoints, apply };
}

export function stateAt<State, Step>(
  trace: Trace<State, Step>,
  position: number,
): State {
  const safe = Math.min(trace.steps.length, Math.max(0, position));
  const checkpoint = Math.floor(safe / CHECKPOINT_INTERVAL);
  return trace.steps
    .slice(checkpoint * CHECKPOINT_INTERVAL, safe)
    .reduce(trace.apply, trace.checkpoints[checkpoint]!);
}
