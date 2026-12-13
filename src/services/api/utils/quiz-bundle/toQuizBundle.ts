import {
  legacyEffectsSchema,
  legacyQuizSchema,
} from "@/services/api/schemas/legacyQuiz";
import {
  type QuizBundle,
  quizBundleSchema,
} from "@/services/api/schemas/quizBundle";
import type {
  LegacyQuizFiles,
  QuizBundleAvatars,
  QuizBundleColors,
  QuizBundleDescriptions,
  QuizBundleImages,
  QuizBundleNames,
} from "@/types/quiz-mock";
import type { OwnResultModule } from "@/types/results";
import { uniqueBy } from "@/utils/array/uniqueBy";

import { toBundleAvatars } from "./toBundleAvatars";
import { toBundleAxis } from "./toBundleAxis";
import { toBundleColors } from "./toBundleColors";
import { toBundleDescriptions } from "./toBundleDescriptions";
import { toBundleImages } from "./toBundleImages";
import { toBundleNames } from "./toBundleNames";
import { toBundleSurvey } from "./toBundleSurvey";

// The upload bundle of a quiz of the old site: the bodies that create it in
// the API, made from the export of quiz-conversion-bot and the effects of its
// questions, with the app's own list of the quiz as its result sections (each
// without its identifier, which the API gives). Its orientations first get
// the corrected names given for them (`toBundleNames`), and everything after
// finds them by those names: the axes named after their poles, the avatars,
// the images, the colours and the descriptions. The project is named after
// the quiz, and its orientations get the avatars, the images and the colours
// given for them (`toBundleAvatars`, `toBundleImages`, `toBundleColors`) - an
// icon of the app's set is in the old site's data itself, as the
// orientation's `logoUrl`; the
// quiz and its orientations get the descriptions given for them
// (`toBundleDescriptions`). An axis whose pole the quiz does not have is left out;
// of two axes with one identifier the first is kept. Files that do not fit
// their schemas, and a bundle the API would not take, throw.
export const toQuizBundle = (
  { quiz, effects }: LegacyQuizFiles,
  resultModules: readonly OwnResultModule[],
  avatars: QuizBundleAvatars = {},
  colors: QuizBundleColors = {},
  descriptions: QuizBundleDescriptions = {},
  tags: readonly string[] = [],
  images: QuizBundleImages = {},
  names: QuizBundleNames = {},
  tileColors: Readonly<Record<string, string>> = {},
): QuizBundle => {
  const legacyQuiz = legacyQuizSchema.parse(quiz);
  const exportedSurvey = toBundleSurvey(
    legacyQuiz,
    legacyEffectsSchema.parse(effects),
  );
  const bundleSurvey = {
    ...exportedSurvey,
    orientations: toBundleNames(exportedSurvey.orientations, names),
  };
  const survey = toBundleDescriptions(
    {
      ...bundleSurvey,
      orientations: toBundleColors(
        toBundleImages(
          toBundleAvatars(bundleSurvey.orientations, avatars),
          images,
          tileColors,
        ),
        colors,
      ),
    },
    descriptions,
  );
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
    tags,
  });
};
