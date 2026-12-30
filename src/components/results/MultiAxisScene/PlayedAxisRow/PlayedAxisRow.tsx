import { AxisRow } from "@/components/results/AxisRow/AxisRow";
import type { AxisScale } from "@/types/axis";
import type { PoleValues } from "@/types/module-scene";
import { useLeadTitle } from "@/utils/results/multi-axis/useLeadTitle";

import type { PlayedAxis } from "../MultiAxisScene.types";

interface PlayedAxisRowProps {
  axis: PlayedAxis;
  values: PoleValues; // the percents of its sides now
  marker: number | false;
  axisScale?: AxisScale;
}

// One axis of the scene, as the card draws it. Its title stays on one line,
// whoever leads, and each end of the bar has a place for the points that fly
// to it.
export const PlayedAxisRow = ({
  axis: { id, title, ...axis },
  values,
  marker,
  axisScale,
}: PlayedAxisRowProps) => {
  const start = { ...axis.start, value: values.start };
  const end = { ...axis.end, value: values.end };
  const leadTitle = useLeadTitle({ id, start, end }, axisScale);

  return (
    <li className="relative min-w-0 [&_h3]:flex-nowrap">
      <AxisRow
        name={title}
        leadName={title && leadTitle}
        start={start}
        end={end}
        scale={axisScale}
        marker={marker}
        showLabels
        hasDetails={false}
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
};
