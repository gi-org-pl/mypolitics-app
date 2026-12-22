import { TraitPill } from "@/components/shared/TraitPill/TraitPill";
import type { Orientation } from "@/types/orientation";

interface ShortResultsTraitsProps {
  traits: Orientation[];
}

export const ShortResultsTraits = ({ traits }: ShortResultsTraitsProps) => (
  <div
    data-testid="short-results-traits"
    className="flex min-w-0 flex-1 flex-wrap gap-2 rounded-2xl bg-white p-4"
  >
    {traits.map((trait) => (
      <TraitPill key={trait.id} orientation={trait} />
    ))}
  </div>
);
