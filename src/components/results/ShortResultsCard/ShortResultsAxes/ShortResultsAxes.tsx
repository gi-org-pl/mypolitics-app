import type { ShortResultsAxis } from "@/types/short-results";

import {
  BLOCK_CLASS_NAME,
  SINGLE_COLUMN_AXES_MAX,
} from "../ShortResultsCard.constants";
import { ShortResultsAxisCell } from "./ShortResultsAxisCell/ShortResultsAxisCell";
import { ShortResultsAxisRow } from "./ShortResultsAxisRow/ShortResultsAxisRow";

interface ShortResultsAxesProps {
  axes: ShortResultsAxis[];
}

// Every axis of the card: a row each while there are few, and two columns of
// smaller cells when there are many, so that a quiz of twelve axes is still a
// picture and not a scroll.
export const ShortResultsAxes = ({ axes }: ShortResultsAxesProps) => {
  const hasRows = axes.length <= SINGLE_COLUMN_AXES_MAX;
  const Axis = hasRows ? ShortResultsAxisRow : ShortResultsAxisCell;

  return (
    <div
      data-testid="short-results-axes"
      className={`grid gap-3 ${hasRows ? "" : "grid-cols-2 gap-x-6"} ${BLOCK_CLASS_NAME}`}
    >
      {axes.map((axis) => (
        <Axis key={axis.id} axis={axis} />
      ))}
    </div>
  );
};
