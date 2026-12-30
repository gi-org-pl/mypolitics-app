import type { Ref } from "react";

import type { AxisScale } from "@/types/axis";
import type { PoleValues } from "@/types/module-scene";

import type { PlayedAxis } from "../MultiAxisScene.types";
import { PlayedAxisRow } from "../PlayedAxisRow/PlayedAxisRow";

interface MultiAxisToyProps {
  axes: readonly PlayedAxis[];
  values: readonly PoleValues[]; // of each axis
  marker: number | false;
  axisScale?: AxisScale;
  listRef: Ref<HTMLUListElement>;
}

// The module on the stage of its scene: its axes under each other.
export const MultiAxisToy = ({
  axes,
  values,
  marker,
  axisScale,
  listRef,
}: MultiAxisToyProps) => (
  <ul
    ref={listRef}
    className="mx-auto flex w-full max-w-md min-w-0 grow flex-col justify-center gap-4 md:gap-8"
  >
    {axes.map((axis, place) => (
      <PlayedAxisRow
        key={axis.id}
        axis={axis}
        values={values[place]}
        marker={marker}
        axisScale={axisScale}
      />
    ))}
  </ul>
);
