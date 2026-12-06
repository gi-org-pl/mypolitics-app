import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";

export interface HomeHeroSampleProps {
  orientation: QuizCatalogueOrientation; // the identity of the example
  confidence: number; // 0-100
}
