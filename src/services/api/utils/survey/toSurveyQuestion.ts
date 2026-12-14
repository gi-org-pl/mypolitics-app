import { STEP_ANSWER_KINDS } from "@/constants/quiz-draft";
import {
  possibleAnswerResponseSchema,
  type QuestionAnswerTypeResponse,
  type QuestionResponse,
} from "@/services/api/schemas/survey";
import { readEditorKeys } from "@/services/api/utils/editor-keys/readEditorKeys";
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

// The scale step an answer names in its `config` list, as the editor keeps
// it; an answer of a quiz published before the API had the list names none,
// and its step is read from its text (`getAnswerKind`).
const toStep = (answer: {
  config?: unknown[];
  copies?: unknown[];
}): SurveyAnswerKind | undefined => {
  const step = readEditorKeys(answer).setting("step");

  return typeof step === "string" && Object.hasOwn(STEP_ANSWER_KINDS, step)
    ? STEP_ANSWER_KINDS[step]
    : undefined;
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
      const step = toStep(answer);

      return {
        id: answer.id,
        text: answer.text,
        weight: answer.weight ?? 0,
        orientationIds: toKnownIds(answer.orientationIds, quiz.orientationIds),
        ...(step === undefined ? {} : { step }),
      };
    }),
  };
};
