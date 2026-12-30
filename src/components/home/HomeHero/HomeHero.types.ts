import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface HomeHeroProps {
  quiz: QuizCatalogueEntry; // the identity quiz: its facts, its identities and its address
  isLoading?: boolean; // its facts and its identities are on their way
}
