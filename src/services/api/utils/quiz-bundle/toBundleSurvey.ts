import {
  MOCK_DEFAULT_SURVEY_TYPE,
  MOCK_LANGUAGE,
} from "@/constants/quiz-mocks";
import type {
  LegacyEffects,
  LegacyQuiz,
} from "@/services/api/schemas/legacyQuiz";
import type { BundleSurvey } from "@/services/api/schemas/quizBundle";
import { toMockId } from "@/services/api/utils/mock/toMockId";
import { uniqueBy } from "@/utils/array/uniqueBy";
import { toOwnImageUrl } from "@/utils/url/toOwnImageUrl";

import { toBundleOrientations } from "./toBundleOrientations";
import { toBundleQuestion } from "./toBundleQuestion";
import { toBundleText } from "./toBundleText";

const ONE_CATEGORY = 1;

// A quiz of the old site as the body of `POST /v1/survey`, in Polish, without
// its project (set when it is sent) and without its axes (sent one by one
// after it). A question that cannot be asked is left out (`toBundleQuestion`);
// of two records with one identifier the first is kept. A quiz with one
// category is sent with none - the API refuses a survey with one, and a
// single category is never picked anyway. A quiz with no description is
// described by its title; one with no Polish title throws. Its logo and its
// banner are written on the app's own image host (`toOwnImageUrl`).
export const toBundleSurvey = (
  quiz: LegacyQuiz,
  effects: LegacyEffects,
): BundleSurvey => {
  const title = toBundleText(quiz.title);

  if (!title) throw new TypeError(`The quiz ${quiz.id} has no Polish title`);

  const orientations = toBundleOrientations(quiz, effects);
  const allCategories = uniqueBy(
    (quiz.categories ?? []).flatMap((category) => {
      const name = toBundleText(category.name);

      return name
        ? [
            {
              id: toMockId(category.id),
              name,
              weight: category.weight ?? 1,
            },
          ]
        : [];
    }),
    ({ id }) => id,
  );
  const categories = allCategories.length === ONE_CATEGORY ? [] : allCategories;
  const effectsById = new Map(
    effects.questions.map((question) => [
      toMockId(question.id),
      question.effects,
    ]),
  );
  const categoryIds = new Set(categories.map(({ id }) => id));
  const orientationIds = new Set(orientations.map(({ id }) => id));

  return {
    title,
    description: toBundleText(quiz.description) ?? title,
    type:
      quiz.type === "OFFICIAL" || quiz.type === "COMMUNITY"
        ? quiz.type
        : MOCK_DEFAULT_SURVEY_TYPE,
    isPublic: quiz.isPublic ?? true,
    logoUrl: toOwnImageUrl(quiz.logoUrl || undefined) ?? null,
    imageUrl: toOwnImageUrl(quiz.imageUrl || undefined) ?? null,
    averageFinishTime: Math.round(quiz.averageFinishTime ?? 0),
    categories,
    orientations,
    questions: uniqueBy(
      quiz.questions.flatMap((question) => {
        const bundleQuestion = toBundleQuestion(question, {
          effects: effectsById.get(toMockId(question.id)),
          categoryIds,
          orientationIds,
        });

        return bundleQuestion ? [bundleQuestion] : [];
      }),
      ({ id }) => id,
    ),
    supportedLanguages: [MOCK_LANGUAGE],
    defaultLanguage: MOCK_LANGUAGE,
  };
};
