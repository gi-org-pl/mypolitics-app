import { QUIZ_LIST_DETAILS_TIMEOUT_MS } from "@/constants/quiz-list";
import {
  type QuizListDetails,
  quizListDetailsSchema,
} from "@/services/api/schemas/quizListItem";

import { getSurveyReply } from "./getSurveyReply";

// What the list of quizzes leaves out about one of them, read from the quiz
// itself. It never rejects: a quiz that cannot be read in time gives nothing,
// and its card shows what the list says.
export const getQuizListDetails = async (
  surveyId: string,
  language: string,
): Promise<QuizListDetails | undefined> => {
  try {
    const details = quizListDetailsSchema.safeParse(
      await getSurveyReply(surveyId, language, {
        timeoutMs: QUIZ_LIST_DETAILS_TIMEOUT_MS,
      }),
    ).data;

    // A quiz whose day is not told is still a quiz that was read.
    return details && { ...details, createdAt: details.createdAt ?? null };
  } catch {
    return undefined;
  }
};
