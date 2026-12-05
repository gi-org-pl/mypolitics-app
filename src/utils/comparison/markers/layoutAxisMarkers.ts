import { PIXEL_EPSILON } from "@/constants/comparison";
import type { AxisMarkerOptions, MarkerRun } from "@/types/comparison";
import { clamp } from "@/utils/number/clamp";

import { placeMarkerRun } from "./placeMarkerRun";

// Where each marker of an axis is drawn, in the order of the values given, so
// that no two are closer than the marker size plus the gap and every one
// stays inside the track. Markers too close are drawn as a run, evenly spaced
// and centred on the mean of their true values; runs that then touch merge.
// When the track is too short for all of them, they share it evenly. The
// values themselves are not changed: ticks stay on them.
export const layoutAxisMarkers = (
  values: readonly number[],
  { size, gap, min, max }: AxisMarkerOptions,
): number[] => {
  const count = values.length;
  const step =
    count > 1 ? Math.min(size + gap, (max - min) / (count - 1)) : size + gap;
  const order = values
    .map((value, index) => ({ value: clamp(value, min, max), index }))
    .sort(
      (first, second) =>
        first.value - second.value || first.index - second.index,
    );
  const runs: MarkerRun[] = [];

  for (const { value, index } of order) {
    let run: MarkerRun = { indexes: [index], values: [value], start: value };
    let previous = runs.at(-1);

    while (
      previous &&
      previous.start + previous.indexes.length * step >
        run.start + PIXEL_EPSILON
    ) {
      runs.pop();
      const merged = [...previous.values, ...run.values];
      run = {
        indexes: [...previous.indexes, ...run.indexes],
        values: merged,
        start: placeMarkerRun(merged, step, min, max),
      };
      previous = runs.at(-1);
    }

    runs.push(run);
  }

  const positions = new Array<number>(count);

  for (const run of runs) {
    run.indexes.forEach((index, place) => {
      positions[index] = run.start + place * step;
    });
  }

  return positions;
};
