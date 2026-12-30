import type { Ref } from "react";

import { OrientationChip } from "@/components/shared/OrientationChip/OrientationChip";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { AxisScale } from "@/types/axis";
import type { PoleSide, PoleValues } from "@/types/module-scene";
import type { ResolvedAxis } from "@/types/results";
import { getAxisShares } from "@/utils/axis/getAxisShares";
import { useDoubleAxisTitle } from "@/utils/results/useDoubleAxisTitle";
import { PolePortrait } from "../PolePortrait/PolePortrait";

interface DoubleAxisToyProps {
  axis: ResolvedAxis;
  marker: number | false;
  axisScale?: AxisScale;
  values: PoleValues;
  portraitRefs: Record<PoleSide, Ref<HTMLDivElement>>;
}

// The module on the stage of its scene, as its card draws it: the name of
// the side that leads, the bar with its marker, and the two sides themselves
// standing at its ends, as large as the parts of the bar they have.
export const DoubleAxisToy = ({
  axis,
  marker,
  axisScale,
  values,
  portraitRefs,
}: DoubleAxisToyProps) => {
  const start = { ...axis.start, value: values.start };
  const end = { ...axis.end, value: values.end };
  const shares = getAxisShares(values.start, values.end, axisScale);
  const { chip } = useDoubleAxisTitle(start, end, axisScale);

  return (
    <div className="@container mx-auto flex w-full max-w-md min-w-0 flex-col gap-3">
      <div className="h-8 min-w-0">{chip && <OrientationChip {...chip} />}</div>
      <div className="flex justify-between md:pt-6">
        {(["start", "end"] as const).map((side) => (
          <PolePortrait
            key={side}
            ref={portraitRefs[side]}
            side={side}
            orientation={axis[side].orientation}
            value={shares?.[side].value ?? values[side]}
          />
        ))}
      </div>
      <UniversalAxis
        start={start}
        end={end}
        scale={axisScale}
        marker={marker}
        showLabels
        hasDetails={false}
      />
    </div>
  );
};
