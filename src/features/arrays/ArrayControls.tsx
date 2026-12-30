import { ARRAY_SIZE } from "../../config/limits";
import { SORT_ALGORITHMS } from "../../core/array/algorithms";
import type { ArrayAlgorithm } from "../../core/array/types";

type ArrayControlsProps = {
  size: number;
  onSizeChange: (size: number) => void;
  onRandomise: () => void;
  algorithm: ArrayAlgorithm;
  setAlgorithm: (algorithm: ArrayAlgorithm) => void;
};

export function ArrayControls({
  size,
  onSizeChange,
  onRandomise,
  algorithm,
  setAlgorithm,
}: ArrayControlsProps) {
  return (
    <div className="flex flex-col items-center w-1/3">
      <label className="flex items-center gap-2">
        Algorithm
        <select
          className="rounded bg-accent px-2 py-1 text-accent-foreground"
          value={algorithm.name}
          onChange={(event) => {
            const next = SORT_ALGORITHMS.find(
              (item) => item.name === event.target.value,
            );
            if (next) setAlgorithm(next);
          }}
        >
          {SORT_ALGORITHMS.map((item) => (
            <option key={item.name}>{item.name}</option>
          ))}
        </select>
      </label>

      <div className="w-full flex justify-between">
        <label htmlFor="sizeSlider">Size</label>
        <span className="">{size}</span>
      </div>
      <input
        id="sizeSlider"
        type="range"
        min={ARRAY_SIZE.min}
        max={ARRAY_SIZE.max}
        value={size}
        onChange={(e) => onSizeChange(Number(e.target.value))}
        className="w-full accent-primary bg-transparent cursor-pointer"
      />
      <button type="button" onClick={onRandomise} className="btn">
        Randomise
      </button>
    </div>
  );
}
