import type { Ref } from "react";

import { OrientationChip } from "@/components/shared/OrientationChip/OrientationChip";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";
import type { AxisScale } from "@/types/axis";
import type { PoleSide, PoleValues } from "@/types/module-scene";
import type { ResolvedAxis } from "@/types/results";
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
// standing at its ends.
export const DoubleAxisToy = ({
  axis,
  marker,
  axisScale,
  values,
  portraitRefs,
}: DoubleAxisToyProps) => {
  const start = { ...axis.start, value: values.start };
  const end = { ...axis.end, value: values.end };
  const { chip } = useDoubleAxisTitle(start, end);

  return (
    <div className="mx-auto flex w-full max-w-md min-w-0 grow flex-col gap-3">
      <div className="h-8 min-w-0">{chip && <OrientationChip {...chip} />}</div>
      <div className="mt-auto flex justify-between pt-2">
        {(["start", "end"] as const).map((side) => (
          <PolePortrait
            key={side}
            ref={portraitRefs[side]}
            side={side}
            orientation={axis[side].orientation}
            value={values[side]}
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
