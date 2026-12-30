import { useMemo, useState } from "react";
import { randomArray, resizeArray } from "../../core/array/values";
import { ARRAY_SIZE } from "../../config/limits";
import { ArrayControls } from "./ArrayControls";
import { ArrayBars } from "./ArrayBars";
import { record, stateAt } from "../../core/trace";
import { apply, initialState } from "../../core/array/apply";
import { usePlayback } from "../../hooks/usePlayback";
import { PlaybackControls } from "../../components/PlaybackControls";
import { SORT_ALGORITHMS } from "../../core/array/algorithms";
import { PseudocodePanel } from "../../components/PseudocodePanel";

export function ArraysPage() {
  const [values, setValues] = useState(() => randomArray(ARRAY_SIZE.default));

  const [algorithm, setAlgorithm] = useState(SORT_ALGORITHMS[0]!);
  const trace = useMemo(
    () => record(initialState(values), algorithm.run(values), apply),
    [values, algorithm],
  );

  const playback = usePlayback(trace, trace.steps.length);
  const state = stateAt(trace, playback.position);

  const activeLine = trace.steps[playback.position - 1]?.line;

  return (
    <section className="mt-6 space-y-4 flex flex-col items-center p-4">
      <ArrayControls
        size={values.length}
        onSizeChange={(size) =>
          setValues((current) => resizeArray(current, size))
        }
        onRandomise={() => setValues(randomArray(values.length))}

        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
      />
      <ArrayBars
        values={state.values}
        comparing={state.comparing}
        sorted={state.sorted}
      />
      <PlaybackControls playback={playback} />
      <PseudocodePanel lines={algorithm.pseudocode} activeLine={activeLine} />
    </section>
  );
}
