import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

export interface QuizCardFeaturedProps {
  quiz: QuizCatalogueEntry;
}

// How the row of a featured card moves: by `lead` places to the right every
// `intervalMs`, each movement taking `durationMs`.
export interface FeaturedRowTiming {
  lead: number;
  intervalMs: number;
  durationMs: number;
}
