import type { Survey } from "@/types/survey";

export interface QuizAboutProps {
  survey: Pick<Survey, "name" | "description" | "authors">;
}
