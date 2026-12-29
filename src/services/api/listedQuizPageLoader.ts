import type { QuizPageText } from "@/types/quiz-catalogue";
import { toListedQuizPage } from "@/utils/quiz-list/toListedQuizPage";

import { listedQuizzesLoader } from "./listedQuizzesLoader";

// The page of the listed quiz (`listedQuizzesLoader`) with a slug, spelled as
// the list has it; `null` for any other quiz, whose page the app describes by
// itself or only the browser can.
export const listedQuizPageLoader = async (
  slug?: string,
): Promise<QuizPageText | null> => {
  const quiz = (await listedQuizzesLoader()).find((item) => item.slug === slug);

  return quiz ? toListedQuizPage(quiz) : null;
};
