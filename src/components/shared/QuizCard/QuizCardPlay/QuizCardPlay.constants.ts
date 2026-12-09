import type {
  StartButtonSize,
  StartButtonTone,
} from "@/components/shared/StartButton/StartButton.types";

import type { QuizCardLayout } from "../QuizCard.types";

// White on a tile; in the brand's colour on a featured card at the tile's
// size, and smaller on a phone row.
export const PLAY_PROPS: Record<
  QuizCardLayout,
  { tone: StartButtonTone; size: StartButtonSize }
> = {
  tile: { tone: "white", size: "md" },
  row: { tone: "primary", size: "sm" },
  featured: { tone: "primary", size: "md" },
};

// A ring of white around it on a tile, and of the brand's colour on a
// featured card, while the card is pointed at or focused.
export const RING_CLASS_NAMES: Record<QuizCardLayout, string> = {
  tile: "ring-0 ring-white/30 group-hover:ring-5 group-has-focus-visible:ring-5",
  row: "",
  featured:
    "ring-0 ring-gi-primary/15 group-hover:ring-5 group-has-focus-visible:ring-5",
};
