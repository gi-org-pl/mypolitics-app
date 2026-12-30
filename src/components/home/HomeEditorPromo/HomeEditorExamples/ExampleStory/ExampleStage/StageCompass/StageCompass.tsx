import { useLingui } from "@lingui/react";

import { NolanMap } from "@/components/results/NolanMap/NolanMap";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import type { NolanQuadrantKey } from "@/types/results";

import type { ExampleStageProps } from "../ExampleStage.types";
import { CORNER_CLASS_NAMES } from "./StageCompass.constants";

// The map of the compass, with the picture of an orientation in the corner
// of its part.
export const StageCompass = ({
  stage,
  orientations,
}: Omit<ExampleStageProps<"compass">, "hasResults">) => {
  const { i18n } = useLingui();
  const find = (corner: NolanQuadrantKey) =>
    orientations.find(({ id }) => id === stage.quadrants[corner]);
  const corners = Object.keys(CORNER_CLASS_NAMES) as NolanQuadrantKey[];

  return (
    <NolanMap
      description=""
      horizontalName={i18n._(stage.horizontalName)}
      verticalName={i18n._(stage.verticalName)}
      quadrants={Object.fromEntries(
        corners.map((corner) => [corner, { color: find(corner)?.color }]),
      )}
      position={null}
      otherPosition={null}
    >
      {corners.map((corner) => (
        <span
          key={corner}
          className={`absolute flex ${CORNER_CLASS_NAMES[corner]}`}
        >
          <OrientationAvatar
            color={find(corner)?.color}
            imageUrl={find(corner)?.imageUrl}
            size="pill"
          />
        </span>
      ))}
    </NolanMap>
  );
};
