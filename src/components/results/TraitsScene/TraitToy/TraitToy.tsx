import type { Ref } from "react";

import type { Orientation } from "@/types/orientation";

import { TraitLabel } from "../TraitLabel/TraitLabel";
import { TraitRing } from "../TraitRing/TraitRing";

interface TraitToyProps {
  orientation: Orientation;
  shares: readonly number[]; // how full each part of the ring is, 0-1
  label: string; // what the ring shows, in words
  partsRef: Ref<HTMLDivElement>;
}

// The module on the stage of its scene: the trait in its ring, and under it
// the pill of the card, there only while the ring is closed.
export const TraitToy = ({
  orientation,
  shares,
  label,
  partsRef,
}: TraitToyProps) => {
  const isEarned = shares.every((share) => share === 1);

  return (
    <div className="mx-auto flex w-full max-w-md min-w-0 flex-col items-center justify-center gap-4 md:gap-6">
      <TraitRing
        orientation={orientation}
        shares={shares}
        label={label}
        isClosed={isEarned}
        partsRef={partsRef}
      />
      <TraitLabel orientation={orientation} isEarned={isEarned} />
    </div>
  );
};
