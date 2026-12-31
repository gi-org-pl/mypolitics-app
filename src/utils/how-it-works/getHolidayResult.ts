import { toScoreTotal } from "@/services/api/utils/result/toScoreTotal";
import type {
  HolidayAnswers,
  HolidayQuiz,
  HolidayResult,
} from "@/types/how-it-works";
import { getScoreValue } from "@/utils/running-state/scores/getScoreValue";
import { calculateResult } from "@/utils/survey/result/calculateResult";

import { getHolidayAnswer } from "./getHolidayAnswer";

// The result of the example quiz, from the functions that calculate and read
// the result of a real one.
export const getHolidayResult = (
  quiz: HolidayQuiz,
  answers: HolidayAnswers,
  prioritizedCategoryIds: string[] = [],
): HolidayResult => {
  const { orientations } = calculateResult(quiz, {
    prioritizedCategoryIds,
    answers: quiz.questions.flatMap((question) => {
      const answer = getHolidayAnswer(question, answers);

      return answer ? [{ questionId: question.id, answerId: answer.id }] : [];
    }),
  });

  return Object.fromEntries(
    orientations.map((scored, index) => {
      const total = toScoreTotal(scored);

      return [
        scored.id,
        {
          ...total,
          orientation: quiz.orientations[index],
          value: getScoreValue(total) ?? 0,
        },
      ];
    }),
  );
};
