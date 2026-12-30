import type { ResultOrientationResponse } from "@/services/api/schemas/result";
import type { Survey, SurveyResult } from "@/types/survey";

export interface ResultCalculation {
  orientations: ResultOrientationResponse[]; // every orientation of the quiz, in its order
}

const getKnown = <Value>(
  values: ReadonlyMap<string, Value>,
  id: string,
): Value => {
  const value = values.get(id);

  if (value === undefined) throw new Error(`The quiz does not have ${id}`);

  return value;
};

// The scores of stored answers, in the shape the API gives them as `results`.
// It has to give the very numbers of the API, so it follows its calculator
// (`CalculatorService` of mypolitics-survey-consumer, mp-qu-2025-1.0.1) step
// by step, in its order, without rounding:
//
//  - an answer gives its weight to each of its orientations, as many times as
//    the orientation is listed;
//  - every question of the quiz, a skipped one too, adds to the maximum of an
//    orientation the highest weight among its answers with that orientation;
//  - both are multiplied by the weight of the category of the question when
//    the taker prioritised it.
//
// It throws when an answer is not one of the quiz: such answers were given to
// a quiz other than the one read, and no numbers for them would be true.
export const calculateResult = (
  {
    orientations,
    categories,
    questions,
  }: Pick<Survey, "orientations" | "categories" | "questions">,
  {
    answers,
    prioritizedCategoryIds = [],
  }: Pick<SurveyResult, "answers" | "prioritizedCategoryIds">,
): ResultCalculation => {
  const totals = new Map(
    orientations.map(({ id }) => [id, { id, points: 0, maxPossible: 0 }]),
  );
  const multipliers = new Map(
    categories
      .filter(({ id }) => prioritizedCategoryIds.includes(id))
      .map(({ id, weight }) => [id, weight]),
  );
  const scoredQuestions = new Map(
    questions.map(({ id, categoryId = "", possibleAnswers }) => [
      id,
      {
        multiplier: multipliers.get(categoryId) ?? 1,
        answers: new Map(possibleAnswers.map((answer) => [answer.id, answer])),
      },
    ]),
  );

  for (const { questionId, answerId } of answers) {
    const question = getKnown(scoredQuestions, questionId);
    const { weight, orientationIds } = getKnown(question.answers, answerId);

    for (const id of orientationIds) {
      getKnown(totals, id).points += weight * question.multiplier;
    }
  }

  for (const question of scoredQuestions.values()) {
    const maxima = new Map<string, number>();

    for (const { weight, orientationIds } of question.answers.values()) {
      for (const id of orientationIds) {
        maxima.set(id, Math.max(maxima.get(id) ?? 0, weight));
      }
    }

    for (const [id, maximum] of maxima) {
      getKnown(totals, id).maxPossible += maximum * question.multiplier;
    }
  }

  return { orientations: [...totals.values()] };
};
