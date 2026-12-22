import { TraitPill } from "@/components/shared/TraitPill/TraitPill";
import type { Orientation } from "@/types/orientation";

import { BLOCK_CLASS_NAME } from "../ShortResultsCard.constants";

interface ShortResultsTraitsProps {
  traits: Orientation[];
}

export const ShortResultsTraits = ({ traits }: ShortResultsTraitsProps) => (
  <div
    data-testid="short-results-traits"
    className={`flex min-w-0 flex-1 flex-wrap gap-2 ${BLOCK_CLASS_NAME}`}
  >
    {traits.map((trait) => (
      <TraitPill key={trait.id} orientation={trait} />
    ))}
  </div>
);
