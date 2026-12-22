import {
  type PossibleAnswerTypeResponse,
  possibleAnswerResponseSchema,
  type QuestionAnswerTypeResponse,
  type QuestionResponse,
} from "@/services/api/schemas/survey";
import type {
  SurveyAnswerKind,
  SurveyQuestion,
  SurveyQuestionAnswerType,
} from "@/types/survey";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { parseItems } from "@/utils/zod/parseItems";

import { toKnownIds } from "./toKnownIds";

const ANSWER_TYPES: Record<
  QuestionAnswerTypeResponse,
  SurveyQuestionAnswerType
> = {
  AGREE_OR_DISAGREE: "agree-or-disagree",
  ONE_OF_MANY: "one-of-many",
};

// The step of an answer whose API type is one. A CUSTOM answer names none:
// in a scale question its step is still read from its text
// (`getAnswerKind`), as quizzes published before carry it.
const ANSWER_STEPS: Partial<
  Record<PossibleAnswerTypeResponse, SurveyAnswerKind>
> = {
  STRONGLY_AGREE: "strongly-agree",
  AGREE: "agree",
  DISAGREE: "disagree",
  STRONGLY_DISAGREE: "strongly-disagree",
};

export const toSurveyQuestion = (
  response: QuestionResponse,
  quiz: {
    categoryIds: ReadonlySet<string>;
    orientationIds: ReadonlySet<string>;
  },
): SurveyQuestion => {
  const { categoryId, answerType } = response;

  return {
    id: response.id,
    categoryId:
      categoryId !== undefined && quiz.categoryIds.has(categoryId)
        ? categoryId
        : undefined,
    text: response.text,
    explanation: response.explanation,
    answerType: answerType ? ANSWER_TYPES[answerType] : "other",
    possibleAnswers: uniqueBy(
      parseItems(response.possibleAnswers, possibleAnswerResponseSchema),
      ({ id }) => id,
    ).map((answer) => {
      const step = answer.type && ANSWER_STEPS[answer.type];

      return {
        id: answer.id,
        text: answer.text,
        weight: answer.weight ?? 0,
        orientationIds: toKnownIds(answer.orientationIds, quiz.orientationIds),
        ...(step ? { step } : {}),
      };
    }),
  };
};
