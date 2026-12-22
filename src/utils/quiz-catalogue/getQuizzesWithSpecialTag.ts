import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import type { QuizSpecialTag } from "@/types/quiz-tags";

// The quizzes of a list tagged with a special tag, in the order of the list.
export const getQuizzesWithSpecialTag = <Quiz extends QuizCatalogueEntry>(
  quizzes: readonly Quiz[],
  tag: QuizSpecialTag,
): Quiz[] => quizzes.filter((quiz) => quiz.specialTags?.includes(tag));
