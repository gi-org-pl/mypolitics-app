import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// tile: the card of a grid. row: the row of a list on a phone.
export type QuizCardLayout = "tile" | "row";

export interface QuizCardProps {
  quiz: QuizCatalogueEntry;
  layout?: QuizCardLayout;
}

// One fact of the quiz as the card shows it: short on the card, in full for
// assistive technology.
export interface QuizCardFact {
  key: "questions" | "takers" | "time";
  icon: string; // the address of its icon
  label: string; // "102", "398 tys.", "15 min"
  accessibleLabel: string; // "102 pytania", "398 tys. rozwiązań", "ok. 15 min"
}

// Where the orientations of the card stand in their movement: the first one
// drawn, and whether they are on their way to the next place.
export interface QuizCardShift {
  offset: number;
  isShifting: boolean;
  isLit: boolean; // in full colour: while moving and shortly after
}
