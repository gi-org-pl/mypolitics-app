import { clamp } from "@/utils/number/clamp";

// Where the first of a run of markers drawn `step` apart goes, so that the
// run is centred on the mean of their values and stays between `min` and
// `max`. The values are the true positions of the markers, in pixels.
export const placeMarkerRun = (
  values: readonly number[],
  step: number,
  min: number,
  max: number,
): number => {
  const length = (values.length - 1) * step;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;

  return clamp(mean - length / 2, min, Math.max(min, max - length));
};
