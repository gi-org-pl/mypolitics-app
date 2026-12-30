import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface HomeHeroProps {
  quiz?: QuizCatalogueEntry; // the quiz tagged for the hero; undefined while it is on its way
}
