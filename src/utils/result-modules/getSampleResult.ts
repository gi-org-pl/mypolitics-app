import type { QuizResult, ResultAnswer } from "@/types/results";
import type { Survey } from "@/types/survey";
import { getDoneQuestions } from "@/utils/running-state/progress/getDoneQuestions";
import { getRunningScores } from "@/utils/running-state/scores/getRunningScores";
import { pickOrientationAnswer } from "@/utils/survey/debug/pickOrientationAnswer";

// The result of a made-up taker, for drawing the result modules in the
// editor as a taker would see them: every question answered as one of the
// orientations would answer it, the orientations taking turns in their
// order, so that the values differ and the same quiz always gives the same
// result. Scored by the arithmetic of the questionnaire, so that axes,
// traits and the compass are drawn from answers as they are for a taker. A
// quiz without orientations or questions gives a result with no scores.
export const getSampleResult = (survey: Survey): QuizResult => {
  const orientationIds = survey.orientations.map(({ id }) => id);
  const answers: ResultAnswer[] =
    orientationIds.length === 0
      ? []
      : survey.questions.flatMap((question, index) => {
          const answerId = pickOrientationAnswer(
            question,
            orientationIds[index % orientationIds.length],
          );

          return answerId ? [{ questionId: question.id, answerId }] : [];
        });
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
