import type { Ref } from "react";

import { SAMPLE_ANSWER_MAX_POINTS } from "@/constants/module-scene";
import type { Orientation } from "@/types/orientation";

import { TraitLabel } from "../TraitLabel/TraitLabel";
import { TraitRing } from "../TraitRing/TraitRing";

interface TraitToyProps {
  orientation: Orientation;
  points: readonly number[]; // the points of each question
  asked: number; // the place of the question that is asked now
  partsRef: Ref<HTMLDivElement>;
}

// The module on the stage of its scene: the trait in its ring, and under it
// the pill of the card, there only while the ring is closed.
export const TraitToy = ({
  orientation,
  points,
  asked,
  partsRef,
}: TraitToyProps) => {
  const isEarned = points.every((value) => value === SAMPLE_ANSWER_MAX_POINTS);

  return (
    <div className="mx-auto flex w-full max-w-md min-w-0 grow flex-col items-center justify-center gap-4 md:gap-6">
      <TraitRing
        orientation={orientation}
        points={points}
        asked={asked}
        isClosed={isEarned}
        partsRef={partsRef}
      />
      <TraitLabel orientation={orientation} isEarned={isEarned} />
    </div>
  );
};
