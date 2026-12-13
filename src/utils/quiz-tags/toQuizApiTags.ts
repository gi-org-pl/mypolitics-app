import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";

// The tags to store with a quiz in the API, as it keeps them: the topics,
// then the special tags, by their ids. The bundles of the quizzes carry
// these.
export const toQuizApiTags = (
  quiz: Pick<QuizCatalogueEntry, "tags" | "specialTags">,
): string[] => [...quiz.tags, ...(quiz.specialTags ?? [])];
