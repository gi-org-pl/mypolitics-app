import { SCALE_STOP_COUNT } from "@/constants/comparison";
import type { SurveyPossibleAnswer, SurveyQuestion } from "@/types/survey";
import { getAnswerPosition } from "@/utils/comparison/difference/getAnswerPosition";
import { isNumber } from "@/utils/number/isNumber";
import type { ScaleDrawing } from "../AnswerScale.types";

// What the scale of a question draws: each stop with its answer and who
// chose it; the gap between the taker's answer and the nearest answer of the
// others; and, for a person with several answers - an orientation - a band
// from the lowest to the highest of them.
export const toScaleDrawing = (
  question: SurveyQuestion,
  answers: readonly (readonly SurveyPossibleAnswer[])[],
): ScaleDrawing => {
  const positions = answers.map((personAnswers) =>
    personAnswers
      .map((answer) => getAnswerPosition(question, answer))
      .filter(isNumber),
  );
  const stops = Array.from({ length: SCALE_STOP_COUNT }, (_, position) => ({
    position,
    answer: question.possibleAnswers.find(
      (answer) => getAnswerPosition(question, answer) === position,
    ),
    people: positions.flatMap((personPositions, person) =>
      personPositions.includes(position) ? [person] : [],
    ),
  }));
  const [taker, ...others] = positions;
  const otherPositions = others.flat();
  const nearest =
    taker[0] === undefined
      ? undefined
      : otherPositions.reduce<number | undefined>(
          (best, position) =>
            best === undefined ||
            Math.abs(position - taker[0]) < Math.abs(best - taker[0])
              ? position
              : best,
          undefined,
        );
  const several = others.find((personPositions) => personPositions.length > 1);

  return {
    stops,
    gap:
      nearest !== undefined && nearest !== taker[0]
        ? {
            from: Math.min(nearest, taker[0]),
            to: Math.max(nearest, taker[0]),
          }
        : undefined,
    band: several
      ? { from: Math.min(...several), to: Math.max(...several) }
      : undefined,
  };
};
