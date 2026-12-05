import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import {
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import type { LegacyQuizFiles } from "@/types/quiz-mock";
import type { OwnResultModule } from "@/types/results";
import { uniqueBy } from "@/utils/array/uniqueBy";

import { toBundleAxis } from "./toBundleAxis";
import { toBundleSurvey } from "./toBundleSurvey";

// The upload bundle of a quiz of the old site: the bodies that create it in
// the API, made from the export of quiz-conversion-bot and the effects of its
// questions, with the app's own list of the quiz as its result sections (each
// without its identifier, which the API gives). The project is named after
// the quiz. An axis whose pole the quiz does not have is left out; of two
// axes with one identifier the first is kept. Files that do not fit their
// schemas, and a bundle the API would not take, throw.
export const toQuizBundle = (
  { quiz, effects }: LegacyQuizFiles,
  resultModules: readonly OwnResultModule[],
): QuizBundle => {
  const legacyQuiz = legacyQuizSchema.parse(quiz);
  const survey = toBundleSurvey(legacyQuiz, legacyEffectsSchema.parse(effects));
  const namesById = new Map(
    survey.orientations.map(({ id, generalName }) => [id, generalName.pl]),
  );

  return quizBundleSchema.parse({
    project: {
      name: survey.title,
      defaultLanguage: survey.defaultLanguage,
      supportedLanguages: survey.supportedLanguages,
    },
    survey,
    axes: uniqueBy(
      (legacyQuiz.axes ?? []).flatMap((axis) => {
        const bundleAxis = toBundleAxis(axis, namesById);

        return bundleAxis ? [bundleAxis] : [];
      }),
      ({ id }) => id,
    ),
    resultSections: resultModules.map(({ id: _id, ...section }) => section),
  });
};
