import { CompassMap } from "@/components/shared/CompassMap/CompassMap";

import { AxisPill } from "./AxisPill/AxisPill";
import type { NolanMapProps } from "./NolanMap.types";

// The map of the result's Nolan chart with the names of its two axes beside
// it. The map itself is `CompassMap`; the image and its description are this
// element's, because the axis names and coordinates belong to the picture.
// It is a container, so that the pills of the axes follow its width.
export const NolanMap = ({
  description,
  horizontalName,
  verticalName,
  quadrants,
  position,
  trail,
  region,
  otherOrientation,
  otherPosition,
  others,
  children,
}: NolanMapProps) => (
  <div className="relative w-full min-w-0">
    <div
      role="img"
      aria-label={description}
      className="@container flex w-full min-w-0 flex-col gap-3"
    >
      <div className="flex min-w-0 gap-3">
        <div className="min-w-0 flex-1">
          <CompassMap
            quadrants={quadrants}
            position={position}
            trail={trail}
            region={region}
            otherOrientation={otherOrientation}
            otherPosition={otherPosition}
            others={others}
          />
        </div>
        <div className="relative w-8 shrink-0">
          <AxisPill
            side="vertical"
            name={verticalName}
            coordinate={position?.y}
          />
        </div>
      </div>
      <div className="mr-11 flex min-w-0 justify-center">
        <AxisPill
          side="horizontal"
          name={horizontalName}
          coordinate={position?.x}
        />
      </div>
    </div>
    {children && (
      <div className="absolute inset-x-0 top-0 mr-11 aspect-square">
        {children}
      </div>
    )}
  </div>
);
