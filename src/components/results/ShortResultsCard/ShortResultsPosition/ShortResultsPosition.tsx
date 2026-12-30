import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { CompassMap } from "@/components/shared/CompassMap/CompassMap";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import { getCompassRows } from "@/utils/results/compass/getCompassRows";
import { getModulePosition } from "@/utils/results/compass/getModulePosition";
import { toNolanChartProps } from "@/utils/results/compass/toNolanChartProps";

import { ShortResultsAxisName } from "../ShortResultsAxisName/ShortResultsAxisName";
import { ShortResultsBlock } from "../ShortResultsBlock/ShortResultsBlock";

interface ShortResultsPositionProps {
  module: ResolvedModuleOf<"nolan_chart">;
}

// Where the taker stands: the map of the compass, and its two axes beside it.
// A bar is wide enough for the number of a side at the least share that shows one.
export const ShortResultsPosition = ({ module }: ShortResultsPositionProps) => {
  const chart = toNolanChartProps(module);
  const position = getModulePosition(module);

  return (
    <ShortResultsBlock
      testId="short-results-position"
      className="flex items-center gap-3"
    >
      <div className="w-27 shrink-0">
        <CompassMap
          quadrants={chart.quadrants}
          position={position}
          region={chart.region}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {getCompassRows(chart, position).map(
          ({ direction, name, leadName, start, end }) => (
            <div
              key={direction}
              className="grid grid-cols-[minmax(0,1fr)_15rem] items-center gap-3"
            >
              <ShortResultsAxisName name={name} leadName={leadName} />
              <UniversalAxis
                start={start}
                end={end}
                scale={module.axisScale}
                hasDetails={false}
              />
            </div>
          ),
        )}
      </div>
    </ShortResultsBlock>
  );
};
