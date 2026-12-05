import {
  MOCK_ALGORITHM,
  MOCK_DEFAULT_SURVEY_TYPE,
  MOCK_ID_SUFFIXES,
  MOCK_LANGUAGE,
} from "@/constants/quiz-mocks";
import type {
  LegacyEffects,
  LegacyQuiz,
} from "@/services/api/schemas/legacyQuiz";
import type { MockSurveyReply } from "@/types/quiz-mock";
import { uniqueBy } from "@/utils/array/uniqueBy";

import { toMockAxis } from "./toMockAxis";
import { toMockId } from "./toMockId";
import { toMockOrientations } from "./toMockOrientations";
import { toMockQuestion } from "./toMockQuestion";
import { toPolishText } from "./toPolishText";

// A quiz of the old site as the API sends a survey (`GET /v1/survey/{id}`),
// in Polish. Its project is made from it (`MOCK_ID_SUFFIXES.project`). An axis
// whose pole the quiz does not have is left out, and so is a question that
// cannot be asked (`toMockQuestion`); of two records with one identifier the
// first is kept.
export const toMockSurvey = (
  quiz: LegacyQuiz,
  effects: LegacyEffects,
): MockSurveyReply => {
  const surveyId = toMockId(quiz.id);
  const orientations = toMockOrientations(quiz, effects, surveyId);
  const namesById = new Map(
    orientations.map(({ id, generalName }) => [id, generalName]),
  );
  const categories = uniqueBy(
    (quiz.categories ?? []).map((category) => ({
      id: toMockId(category.id),
      name: toPolishText(category.name),
      weight: category.weight ?? 1,
    })),
    ({ id }) => id,
  );
  const effectsById = new Map(
    effects.questions.map((question) => [
      toMockId(question.id),
      question.effects,
    ]),
  );
  const categoryIds = new Set(categories.map(({ id }) => id));
  const orientationIds = new Set(namesById.keys());

  return {
    id: surveyId,
    title: toPolishText(quiz.title),
    description: toPolishText(quiz.description),
    createdAt: quiz.createdAt ?? null,
    type: quiz.type || MOCK_DEFAULT_SURVEY_TYPE,
    isPublic: quiz.isPublic ?? true,
    logoUrl: quiz.logoUrl || null,
    imageUrl: quiz.imageUrl || null,
    averageFinishTime: quiz.averageFinishTime ?? null,
    projectId: toMockId(quiz.id, MOCK_ID_SUFFIXES.project),
    version: quiz.version ?? null,
    algorithm: MOCK_ALGORITHM,
    authors: [],
    defaultLanguage: MOCK_LANGUAGE,
    supportedLanguages: [MOCK_LANGUAGE],
    orientations,
    categories,
    axis: uniqueBy(
      (quiz.axes ?? [])
        .map((axis) => toMockAxis(axis, namesById))
        .filter((axis) =>
          [...axis.positiveOrientations, ...axis.negativeOrientations].every(
            (id) => orientationIds.has(id),
          ),
        ),
      ({ id }) => id,
    ),
    questions: uniqueBy(
      quiz.questions.flatMap((question) => {
        const id = toMockId(question.id);
        const reply = toMockQuestion(question, {
          surveyId,
          effects: effectsById.get(id),
          categoryIds,
          orientationIds,
        });

        return reply ? [reply] : [];
      }),
      ({ id }) => id,
    ),
  };
};
