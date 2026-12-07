import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

import type { HomeHeroSampleMotion } from "../HomeHeroSample.types";

export interface HomeHeroSampleExampleProps {
  orientation: QuizCatalogueOrientation; // the identity of the example
  confidence: number; // 0-100
  motion: HomeHeroSampleMotion;
  names: readonly string[]; // every name an example can have, to keep the height of the tallest
}
