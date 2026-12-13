import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizSpecialTag } from "@/types/quiz-tags";

// The quizzes of a list tagged with a special tag, in the order of the list.
export const getQuizzesWithSpecialTag = (
  quizzes: readonly QuizCatalogueEntry[],
  tag: QuizSpecialTag,
): QuizCatalogueEntry[] =>
  quizzes.filter((quiz) => quiz.specialTags?.includes(tag));
