import type { CSSProperties } from "react";

import type { TraitsIllustrationPillProps } from "../TraitsIllustration.types";

// A trait pill in the shape of `TraitPill`, with a white line where the name
// would be: in its colour when earned, grey when not. The colour changes
// smoothly, and at once under reduced motion.
export const TraitsIllustrationPill = ({
  pill,
  isEarned,
}: TraitsIllustrationPillProps) => (
  <div
    data-testid="traits-illustration-pill"
    data-earned={isEarned}
    className={`flex h-8 items-center rounded-lg px-4 transition-colors duration-300 ease-in-out motion-reduce:transition-none ${isEarned ? "bg-(--trait-color)" : "bg-gi-dark-ash"}`}
    style={{ "--trait-color": pill.color } as CSSProperties}
  >
    <span className={`h-2.5 ${pill.width} rounded-full bg-white/80`} />
  </div>
);
