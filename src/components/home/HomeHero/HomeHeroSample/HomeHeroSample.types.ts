import type { Ref } from "react";

import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

// How an example is drawn: in place, sliding in from the right, or sliding
// out to the left.
export type HomeHeroSampleMotion = "none" | "enter" | "leave";

// One example result the card draws.
export interface HomeHeroSampleEntry {
  id: number; // tells the examples apart while one replaces another
  orientation: QuizCatalogueOrientation;
  confidence: number; // 0-100
  motion: HomeHeroSampleMotion;
}

export interface HomeHeroSampleProps {
  ref?: Ref<HTMLElement>; // the card, to tell whether it is on screen
  orientation: QuizCatalogueOrientation; // the example assistive technology hears
  confidence: number; // its confidence, 0-100
  examples: readonly HomeHeroSampleEntry[]; // the examples drawn now, the leaving one first
  names: readonly string[]; // every name an example can have
  sizerRef?: Ref<HTMLDivElement>; // the unseen column of names, to measure which fit
}
