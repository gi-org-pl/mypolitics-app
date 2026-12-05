import { MOCK_SCALE_ANSWERS } from "@/constants/quiz-mocks";
import type {
  LegacyEffectSide,
  LegacyQuestion,
  LegacyQuestionEffects,
} from "@/services/api/schemas/legacyQuiz";
import type {
  BundleAnswer,
  BundleQuestion,
} from "@/services/api/schemas/quizBundle";
import { toMockId } from "@/services/api/utils/mock/toMockId";

import { toBundleText } from "./toBundleText";

// The weight an answer gets when the old site weighed it at nothing: the API
// takes only a positive one, and the answer feeds nothing anyway.
const NO_WEIGHT_ANSWER_WEIGHT = 1;

const toSideIds = (side?: LegacyEffectSide | null): string[] =>
  [...(side?.ideologies ?? []), ...(side?.parties ?? [])].map(({ id }) => id);

// A question of the old site as the API takes it in a survey. A question on
// the scale (`FOR_AND_AGAINST`) is `AGREE_OR_DISAGREE` with the four steps of
// the scale: the two agreeing ones feed the orientations its effects give for
// agreeing, the two disagreeing ones those for disagreeing, each with the
// weight of its step. A question with the author's own answers is
// `ONE_OF_MANY`: its answers with their weights, each feeding what its
// effects give for it (matched by place), after the steps of the scale when
// it has both (`ALL`). Orientations the quiz does not have are dropped. A
// question with no Polish text, or with no answer left, cannot be asked and
// is left out. The API gives the answers their identifiers.
export const toBundleQuestion = (
  question: LegacyQuestion,
  quiz: {
    effects?: LegacyQuestionEffects;
    categoryIds: ReadonlySet<string>;
    orientationIds: ReadonlySet<string>;
  },
): BundleQuestion | undefined => {
  const text = toBundleText(question.text);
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

  const scaleAnswers: BundleAnswer[] =
    question.answerType === "CUSTOM_ONLY"
      ? []
      : MOCK_SCALE_ANSWERS.map((step) => ({
          text: { pl: step.text },
          weight: step.weight,
          orientationIds: toKnownIds(toSideIds(quiz.effects?.[step.side])),
        }));

  const customAnswers: BundleAnswer[] =
    question.answerType === "FOR_AND_AGAINST"
      ? []
      : (question.possibleAnswers ?? []).flatMap((answer, index) => {
          const answerText = toBundleText(answer.text);
          const weight = answer.weight ?? 0;
          const orientationIds = toKnownIds([
            ...(answer.orientationIds ?? []),
            ...toSideIds(quiz.effects?.custom?.[index]),
          ]);

          return answerText
            ? [
                weight > 0
                  ? { text: answerText, weight, orientationIds }
                  : {
                      text: answerText,
                      weight: NO_WEIGHT_ANSWER_WEIGHT,
                      orientationIds: [],
                    },
              ]
            : [];
        });

  const possibleAnswers = [...scaleAnswers, ...customAnswers];

  if (!text || possibleAnswers.length === 0) return undefined;

  return {
    id: toMockId(question.id),
    categoryId:
      categoryId && quiz.categoryIds.has(categoryId) ? categoryId : null,
    text,
    explanation: toBundleText(question.explanation),
    answerType:
      question.answerType === "FOR_AND_AGAINST"
        ? "AGREE_OR_DISAGREE"
        : "ONE_OF_MANY",
    possibleAnswers,
  };
};
