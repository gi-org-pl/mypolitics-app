import type { QuizResult, ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";

// The result of an answer set, scored by the quiz's own arithmetic - the
// running score of a taker who answered exactly these - with no category
// picked. Nothing is sent and nothing is stored.
export const getExampleResult = (
  survey: Survey,
  answers: ResultAnswer[],
): QuizResult => {
  const scores = getRunningScores(
    survey,
    getDoneQuestions(survey, answers),
    [],
  );

  return {
    scores: Object.fromEntries(
      Object.entries(scores).map(([id, { points, maximum }]) => [
        id,
        { points, maximum },
      ]),
    ),
    answers,
  };
};
