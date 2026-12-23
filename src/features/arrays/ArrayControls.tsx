import { ARRAY_SIZE } from "../../config/limits";

type ArrayControlsProps = {
  size: number;
  onSizeChange: (size: number) => void;
  onRandomise: () => void;
};

export function ArrayControls({
  size,
  onSizeChange,
  onRandomise,
}: ArrayControlsProps) {
  return (
    <div className="flex flex-col items-center max-w-md">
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
      <button
        type="button"
        onClick={onRandomise}
        className="
        bg-primary text-primary-foreground hover:bg-primary-hover 
        hover:cursor-pointer rounded px-3 py-1"
      >
        Randomise
      </button>
    </div>
  );
}
