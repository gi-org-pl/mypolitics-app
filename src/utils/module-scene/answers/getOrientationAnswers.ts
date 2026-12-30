import type { DoneQuestion } from "@/types/checkpoint";
import type { OrientationAnswer } from "@/types/module-scene";
import type { Survey } from "@/types/survey";
import { getOrientationIds } from "@/utils/running-state/orientations/getOrientationIds";
import { getQuestionMultiplier } from "@/utils/running-state/scores/getQuestionMultiplier";
import { getQuestionScores } from "@/utils/running-state/scores/getQuestionScores";
import { getAnswerKind } from "@/utils/survey/questions/getAnswerKind";

// Every question that can feed an orientation, by the same arithmetic the
// result is counted with: the ones that gave the most first, then in the
// order of the quiz.
export const getOrientationAnswers = (
  survey: Pick<Survey, "categories" | "orientations">,
  doneQuestions: readonly DoneQuestion[],
  orientationId: string,
  prioritizedCategoryIds: readonly string[] = [],
): OrientationAnswer[] => {
  const orientationIds = getOrientationIds(survey);

  return doneQuestions
    .flatMap(({ question, answer }): OrientationAnswer[] => {
      const multiplier = getQuestionMultiplier(
        question,
        survey.categories,
        prioritizedCategoryIds,
      );
      const getScore = (given: DoneQuestion["answer"]) =>
        getQuestionScores(
          { question, answer: given },
          multiplier,
          orientationIds,
        )[orientationId];
      const score = getScore(answer);

      if (!score) return [];

      return [
        {
          ...score,
          questionId: question.id,
          thesis: question.text,
          answer: answer?.text,
          kind: answer && getAnswerKind(question, answer),
          best: question.possibleAnswers.find(
            (possible) => getScore(possible)?.points === score.maximum,
          )?.text,
        },
      ];
    })
    .sort((first, second) => second.points - first.points);
};
