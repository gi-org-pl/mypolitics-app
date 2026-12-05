import { MOCK_ID_SUFFIXES, MOCK_SCALE_ANSWERS } from "@/constants/quiz-mocks";
import type {
  LegacyQuestion,
  LegacyQuestionEffects,
} from "@/services/api/schemas/legacyQuiz";
import type { MockAnswerReply, MockQuestionReply } from "@/types/quiz-mock";

import { toMockId } from "./toMockId";
import { toPolishText } from "./toPolishText";

// A question of the old site as a question of the API. A question on the
// scale (`FOR_AND_AGAINST`) is `AGREE_OR_DISAGREE` with the four steps of the
// scale: the two agreeing ones feed the orientations its effects give for
// agreeing, the two disagreeing ones those for disagreeing, each with the
// weight of its step. A question with the author's own answers is
// `ONE_OF_MANY`: its answers with their weights, after the steps of the scale
// when it has both (`ALL`). Orientations the quiz does not have are dropped.
// A question with no Polish text, or with no answer left, cannot be asked and
// is left out.
export const toMockQuestion = (
  question: LegacyQuestion,
  quiz: {
    surveyId: string;
    effects?: LegacyQuestionEffects;
    categoryIds: ReadonlySet<string>;
    orientationIds: ReadonlySet<string>;
  },
): MockQuestionReply | undefined => {
  const id = toMockId(question.id);
  const text = toPolishText(question.text);
  const categoryId = question.categoryId
    ? toMockId(question.categoryId)
    : undefined;
  const toKnownIds = (legacyIds: readonly string[]): string[] => [
    ...new Set(
      legacyIds
        .map((legacyId) => toMockId(legacyId))
        .filter((orientationId) => quiz.orientationIds.has(orientationId)),
    ),
  ];

  const scaleAnswers: MockAnswerReply[] =
    question.answerType === "CUSTOM_ONLY"
      ? []
      : MOCK_SCALE_ANSWERS.map((step, index) => {
          const side = quiz.effects?.[step.side];

          return {
            id: toMockId(question.id, MOCK_ID_SUFFIXES.scaleAnswer + index),
            text: step.text,
            weight: step.weight,
            questionId: id,
            orientationIds: toKnownIds(
              [...(side?.ideologies ?? []), ...(side?.parties ?? [])].map(
                (reference) => reference.id,
              ),
            ),
          };
        });

  const customAnswers: MockAnswerReply[] =
    question.answerType === "FOR_AND_AGAINST"
      ? []
      : (question.possibleAnswers ?? []).flatMap((answer, index) => {
          const answerText = toPolishText(answer.text);

          return answerText
            ? [
                {
                  id: toMockId(
                    question.id,
                    MOCK_ID_SUFFIXES.customAnswer + index,
                  ),
                  text: answerText,
                  weight: answer.weight ?? 0,
                  questionId: id,
                  orientationIds: toKnownIds(answer.orientationIds ?? []),
                },
              ]
            : [];
        });

  const possibleAnswers = [...scaleAnswers, ...customAnswers];

  if (!text || possibleAnswers.length === 0) return undefined;

  return {
    id,
    surveyId: quiz.surveyId,
    categoryId:
      categoryId && quiz.categoryIds.has(categoryId) ? categoryId : null,
    text,
    explanation: toPolishText(question.explanation),
    answerType:
      question.answerType === "FOR_AND_AGAINST"
        ? "AGREE_OR_DISAGREE"
        : "ONE_OF_MANY",
    status: "LIVE",
    possibleAnswers,
  };
};
