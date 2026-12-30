import type { QuizListEntry } from "@/types/quiz-catalogue";

import { getPreparedQuizEntries } from "./getPreparedQuizEntries.fixtures";

// The quizzes of the main lists for a test or a story: the prepared ones but
// those of the educational section.
export const QUIZ_CATALOGUE: QuizListEntry[] = getPreparedQuizEntries().filter(
  (quiz) => quiz.specialTags?.includes("listing"),
);
