import { useLingui } from "@lingui/react/macro";
import { useState } from "react";

import { CompassMap } from "@/components/shared/CompassMap/CompassMap";
import { ILLUSTRATION_STEP_MS } from "@/constants/illustration";
import type { NolanQuadrantKey } from "@/types/results";
import { useAutoStep } from "@/utils/motion/useAutoStep";
import {
  ILLUSTRATION_QUADRANTS,
  QUADRANT_ORDER,
  QUADRANT_POSITIONS,
} from "./NolanIllustration.constants";
import { NolanIllustrationQuadrant } from "./NolanIllustrationQuadrant/NolanIllustrationQuadrant";

// The compass: the dot stands where the answers put the taker on two axes,
// and the quadrant it stands in is filled. The dot moves from quadrant to
// quadrant by itself until a quadrant is pressed; from then on it goes where
// it is sent.
export const NolanIllustration = () => {
  const { t } = useLingui();
  const [chosen, setChosen] = useState<NolanQuadrantKey | null>(null);
  const step = useAutoStep(
    QUADRANT_ORDER.length,
    ILLUSTRATION_STEP_MS,
    chosen !== null,
  );
  const quadrant = chosen ?? QUADRANT_ORDER[step];

  return (
    <div
      role="group"
      aria-label={t`Kompas: kropka pokazuje Twoje miejsce na dwóch osiach, a ćwiartka, w której stoi, je nazywa.`}
      className="relative mx-auto w-full max-w-56 min-w-0"
    >
      <div aria-hidden="true">
        <CompassMap
          quadrants={ILLUSTRATION_QUADRANTS}
          position={QUADRANT_POSITIONS[quadrant]}
        />
      </div>
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
        {QUADRANT_ORDER.map((key) => (
          <NolanIllustrationQuadrant
            key={key}
            quadrant={key}
            isCurrent={key === quadrant}
            onChoose={setChosen}
          />
        ))}
      </div>
    </div>
  );
};
