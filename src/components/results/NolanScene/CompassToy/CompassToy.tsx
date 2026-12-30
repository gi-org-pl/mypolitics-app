import { AxisPill } from "@/components/results/AxisPill/AxisPill";
import { NolanMap } from "@/components/results/NolanMap/NolanMap";
import { useContributionsDescription } from "@/utils/compass/contributions/useContributionsDescription";
import { getPaceStyle } from "@/utils/module-scene/getPaceStyle";
import { useMapDescription } from "@/utils/results/compass-title/useMapDescription";
import { toSingleLine } from "@/utils/text/toSingleLine";

import { ContributionsMap } from "../ContributionsMap/ContributionsMap";
import type { CompassToyProps } from "./CompassToy.types";

// The map of the compass with the way to the result: the point walks from
// the centre, category by category. Where nobody knows the way, the map of
// the card.
export const CompassToy = ({
  chart: { horizontal, vertical, quadrants, region },
  title,
  position,
  contributions,
  pickedId,
  walk: { isWalking, stepMs, point, aheadIds },
}: CompassToyProps) => {
  const horizontalName = toSingleLine(horizontal.name);
  const verticalName = toSingleLine(vertical.name);
  const arrows = contributions?.arrows ?? [];
  const wayDescription = useContributionsDescription(arrows);
  const placeDescription = useMapDescription({
    title,
    horizontalName,
    verticalName,
    position,
  });

  if (!contributions)
    return (
      <div className="mx-auto w-full max-w-sm">
        <NolanMap
          description={placeDescription}
          horizontalName={horizontalName}
          verticalName={verticalName}
          quadrants={quadrants}
          position={position}
          region={region}
          otherPosition={null}
        />
      </div>
    );

  return (
    <div
      className="@container mx-auto flex w-[min(100%,max(17.5rem,100dvh-26rem))] min-w-0 flex-col gap-3 md:w-[min(100%,85vh-18rem)]"
      style={isWalking ? getPaceStyle(stepMs) : undefined}
    >
      <div className="flex min-w-0 gap-3">
        <div className="min-w-0 flex-1">
          <ContributionsMap
            zoomWindow={contributions.window}
            arrows={arrows}
            hiddenIds={isWalking ? aheadIds : []}
            mutedIds={
              pickedId === undefined
                ? []
                : arrows
                    .map(({ categoryId }) => categoryId)
                    .filter((id) => id !== pickedId)
            }
            position={contributions.position}
            dot={isWalking ? point : undefined}
            quadrants={quadrants}
            description={wayDescription}
          />
        </div>
        <div className="relative w-8 shrink-0">
          <AxisPill side="vertical" name={verticalName} />
        </div>
      </div>
      <div className="mr-11 flex min-w-0 justify-center">
        <AxisPill side="horizontal" name={horizontalName} />
      </div>
    </div>
  );
};
