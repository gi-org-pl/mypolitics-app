import type { AnswerEffect } from "@/types/debug";
import type { Survey, SurveyQuestion } from "@/types/survey";
import { toDisplayOrientation } from "@/utils/orientation/toDisplayOrientation";

// What every possible answer of a question does: its weight and the
// orientations of the quiz it gives that weight to.
export const getAnswerEffects = (
  survey: Pick<Survey, "orientations">,
  question: Pick<SurveyQuestion, "possibleAnswers">,
): AnswerEffect[] => {
  const byId = new Map(
    survey.orientations.map((orientation) => [orientation.id, orientation]),
  );

  return question.possibleAnswers.map((answer) => ({
    answer,
    orientations: answer.orientationIds.flatMap((id) => {
      const orientation = byId.get(id);

      return orientation ? [toDisplayOrientation(orientation)] : [];
    }),
  }));
};
