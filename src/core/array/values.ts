import { ARRAY_SIZE, ARRAY_VALUE } from "../../config/limits";

export function clampSize(size: number): number {
  if (!Number.isFinite(size)) return ARRAY_SIZE.default;
  return Math.min(ARRAY_SIZE.max, Math.max(ARRAY_SIZE.min, Math.round(size)));
}

function randomValue(): number {
  const { min, max } = ARRAY_VALUE;
  return min + Math.floor(Math.random() * (max - min + 1));
}

export function randomArray(size: number): number[] {
  return Array.from({ length: clampSize(size) }, randomValue);
}

// return new array for new reference
export function resizeArray(values: readonly number[], size: number): number[] {
  const target = clampSize(size);
  const extra = Math.max(0, target - values.length);
  return [
    ...values.slice(0, target),
    ...Array.from({ length: extra }, randomValue),
  ];
}
