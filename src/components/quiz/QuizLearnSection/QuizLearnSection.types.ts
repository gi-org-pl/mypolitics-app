import type { QuizExample } from "@/types/quiz-example";
import type { Survey } from "@/types/survey";

export interface QuizLearnSectionProps {
  survey: Survey; // a migrated quiz
  example: QuizExample; // the first example result: the ranking row draws its module
}

// What a row of the section tells about the result.
export type QuizLearnRowKind = "map" | "identity" | "ranking" | "comparison";
