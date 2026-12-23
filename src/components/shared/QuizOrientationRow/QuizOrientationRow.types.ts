import type { OrientationRowShift } from "@/types/orientation-row";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

// card: along the bottom of a quiz card of a grid (36 px, 44 px from the
// tablet up). band: along the bottom of a wide band such as the hero of the
// home page (40 px, 52 px from the tablet up). hero: along the bottom of the
// band of one quiz, where it is the picture (72 px, 88 px from the tablet up).
export type QuizOrientationRowSize = "card" | "band" | "hero";

export interface QuizOrientationRowProps {
  orientations: readonly QuizCatalogueOrientation[];
  shift: OrientationRowShift;
  base: string; // the colour of the picture behind the row: the veil and the side fades take it
  size?: QuizOrientationRowSize;
}
