import type { ShortResultsAxis } from "@/types/short-results";

import { ShortResultsBlock } from "../ShortResultsBlock/ShortResultsBlock";
import { SINGLE_COLUMN_AXES_MAX } from "../ShortResultsCard.constants";
import { ShortResultsAxisCell } from "./ShortResultsAxisCell/ShortResultsAxisCell";
import { ShortResultsAxisHero } from "./ShortResultsAxisHero/ShortResultsAxisHero";
import { ShortResultsAxisRow } from "./ShortResultsAxisRow/ShortResultsAxisRow";

interface ShortResultsAxesProps {
  axes: ShortResultsAxis[];
  zoom: number;
  isAlone: boolean; // the card says nothing else of the taker
}

// Every axis of the card: a row each while there are few, and two columns of
// smaller cells when there are many, so that a quiz of twelve axes is still a
// picture and not a scroll. Drawn larger, each name is over its bar, which
// gets the whole width. A single axis alone shows who leads it, large.
export const ShortResultsAxes = ({
  axes,
  zoom,
  isAlone,
}: ShortResultsAxesProps) => {
  const [first] = axes;

  if (isAlone && axes.length === 1 && first.lead) {
    return (
      <ShortResultsBlock testId="short-results-axes" className="" zoom={zoom}>
        <ShortResultsAxisHero axis={first} lead={first.lead} />
      </ShortResultsBlock>
    );
  }

  const hasColumns = axes.length > SINGLE_COLUMN_AXES_MAX;
  const Axis =
    hasColumns || zoom > 1 ? ShortResultsAxisCell : ShortResultsAxisRow;

  return (
    <ShortResultsBlock
      testId="short-results-axes"
      className={`grid gap-3 ${hasColumns ? "grid-cols-2 gap-x-6" : ""}`}
      zoom={zoom}
    >
      {axes.map((axis) => (
        <Axis key={axis.id} axis={axis} />
      ))}
    </ShortResultsBlock>
  );
};
