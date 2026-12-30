import { TraitPill } from "@/components/shared/TraitPill/TraitPill";
import type { Orientation } from "@/types/orientation";

interface TraitLabelProps {
  orientation: Orientation;
  isEarned: boolean;
}

const LAYER_CLASS_NAME =
  "col-start-1 row-start-1 min-w-0 max-w-full transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.3,1.6,0.6,1)] motion-reduce:transition-none";

// The name of the trait: its pill as the card draws it, and while it is not
// earned only the empty place of that pill.
export const TraitLabel = ({ orientation, isEarned }: TraitLabelProps) => (
  <div
    data-testid="trait-label"
    data-earned={isEarned}
    className="grid max-w-full min-w-0 grid-cols-1 justify-items-center"
  >
    <span
      aria-hidden={isEarned}
      className={`flex min-h-8 items-center rounded-lg border border-dashed border-gi-primary/50 px-4 ${LAYER_CLASS_NAME} ${isEarned ? "opacity-0" : ""}`}
    >
      <span className="min-w-0 text-center text-base leading-5 font-bold wrap-break-word text-gi-primary/70">
        {orientation.name}
      </span>
    </span>
    <div
      aria-hidden={!isEarned}
      className={`${LAYER_CLASS_NAME} ${isEarned ? "" : "scale-75 opacity-0"}`}
    >
      <TraitPill orientation={orientation} />
    </div>
  </div>
);
