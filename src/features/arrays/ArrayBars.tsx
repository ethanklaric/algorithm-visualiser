import { ARRAY_VALUE } from "../../config/limits";

type BarState = "default" | "comparing" | "sorted";

const BAR_CLASSES: Record<BarState, string> = {
  default: "bg-base",
  comparing: "bg-compare",
  sorted: "bg-complete",
};

type ArrayBarsProps = {
  values: readonly number[];
  comparing?: readonly number[];
  sorted?: readonly number[];
};

export function ArrayBars({
  values,
  comparing = [],
  sorted = [],
}: ArrayBarsProps) {
  const stateOf = (index: number): BarState => {
    if (comparing.includes(index)) return "comparing";
    if (sorted.includes(index)) return "sorted";
    return "default";
  };

  return (
    <div className="flex h-80 items-end gap-0.5 w-full">
      {values.map((value, index) => (
        <div
          key={index}
          title={String(value)}
          className={`flex-1 rounded-t-lg ${BAR_CLASSES[stateOf(index)]}`}
          style={{ height: `${(value / ARRAY_VALUE.max) * 100}%` }}
        ></div>
      ))}
    </div>
  );
}
