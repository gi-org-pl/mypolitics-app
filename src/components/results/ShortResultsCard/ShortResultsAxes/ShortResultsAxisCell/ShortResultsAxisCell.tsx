import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { ShortResultsAxis } from "@/types/short-results";
import { getShortResultsAxisNames } from "@/utils/short-results/getShortResultsAxisNames";

import { ShortResultsAxisName } from "../../ShortResultsAxisName/ShortResultsAxisName";

interface ShortResultsAxisCellProps {
  axis: ShortResultsAxis;
}

// One axis in a column of two: the names over the bar. The bars of a line
// stand level, whatever the names above them take.
export const ShortResultsAxisCell = ({ axis }: ShortResultsAxisCellProps) => (
  <div
    data-testid="short-results-axis"
    className="flex min-w-0 flex-col justify-end gap-1"
  >
    <ShortResultsAxisName {...getShortResultsAxisNames(axis)} />
    <UniversalAxis
      start={axis.start}
      end={axis.end}
      scale={axis.scale}
      marker={axis.marker}
      hasDetails={false}
    />
  </div>
);
