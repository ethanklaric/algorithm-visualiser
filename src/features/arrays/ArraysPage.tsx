import { useState } from "react";
import { randomArray, resizeArray } from "../../core/array/values";
import { ARRAY_SIZE } from "../../config/limits";
import { ArrayControls } from "./ArrayControls";
import { ArrayBars } from "./ArrayBars";

export function ArraysPage() {
  const [values, setValues] = useState(() => randomArray(ARRAY_SIZE.default));

  return (
    <section className="mt-6 space-y-4">
      <ArrayControls
        size={values.length}
        onSizeChange={(size) =>
          setValues((current) => resizeArray(current, size))
        }
        onRandomise={() => setValues(randomArray(values.length))}
      />
      <ArrayBars values={values} comparing={[1, 5]} sorted={[2, 4]} />
    </section>
  );
}
