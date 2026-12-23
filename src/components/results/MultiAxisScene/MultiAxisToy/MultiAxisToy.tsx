import type { Ref } from "react";

import { AxisRow } from "@/components/results/AxisRow/AxisRow";
import type { PoleValues } from "@/types/module-scene";
import { getLeadName } from "@/utils/results/multi-axis/getLeadName";

import type { PlayedAxis } from "../MultiAxisScene.types";

interface MultiAxisToyProps {
  axes: readonly PlayedAxis[];
  values: readonly PoleValues[]; // of each axis
  marker: number | false;
  listRef: Ref<HTMLUListElement>;
}

// The module on the stage of its scene: its axes under each other, as the
// card draws them. The title of a row stays on one line, whoever leads, and
// each end of a bar has a place for the points that fly to it.
export const MultiAxisToy = ({
  axes,
  values,
  marker,
  listRef,
}: MultiAxisToyProps) => (
  <ul
    ref={listRef}
    className="mx-auto flex w-full max-w-md min-w-0 grow flex-col justify-center gap-4 md:gap-8"
  >
    {axes.map(({ id, title, ...axis }, place) => {
      const start = { ...axis.start, value: values[place].start };
      const end = { ...axis.end, value: values[place].end };

      return (
        <li key={id} className="relative min-w-0 [&_h3]:flex-nowrap">
          <AxisRow
            name={title}
            leadName={title && getLeadName({ id, start, end })}
            start={start}
            end={end}
            marker={marker}
            showLabels
          />
          <span
            data-end="start"
            aria-hidden="true"
            className="absolute bottom-8 left-4"
          />
          <span
            data-end="end"
            aria-hidden="true"
            className="absolute right-4 bottom-8"
          />
        </li>
      );
    })}
  </ul>
);
