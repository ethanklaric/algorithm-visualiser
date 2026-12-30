import { useMemo, useState } from "react";
import { randomArray, resizeArray } from "../../core/array/values";
import { ARRAY_SIZE } from "../../config/limits";
import { ArrayControls } from "./ArrayControls";
import { ArrayBars } from "./ArrayBars";
import { record, stateAt } from "../../core/trace";
import { apply, initialState } from "../../core/array/apply";
import { bubbleSort } from "../../core/array/algorithms/bubbleSort";
import { usePlayback } from "../../hooks/usePlayback";
import { PlaybackControls } from "../../components/PlaybackControls";

export function ArraysPage() {
  const [values, setValues] = useState(() => randomArray(ARRAY_SIZE.default));

  const trace = useMemo(
    () => record(initialState(values), bubbleSort.run(values), apply),
    [values],
  );

  const playback = usePlayback(trace, trace.steps.length);
  const state = stateAt(trace, playback.position);

  return (
    <section className="mt-6 space-y-4">
      <ArrayControls
        size={values.length}
        onSizeChange={(size) =>
          setValues((current) => resizeArray(current, size))
        }
        onRandomise={() => setValues(randomArray(values.length))}
      />
      <ArrayBars
        values={state.values}
        comparing={state.comparing}
        sorted={state.sorted}
      />
      <PlaybackControls playback={playback} />
    </section>
  );
}
