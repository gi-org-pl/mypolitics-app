import {
  QUIZ_DRAFT_SCHEMA_VERSION,
  QUIZ_IMAGE_URL_MIME,
} from "@/constants/quiz-draft";
import type { QuizDraft } from "@/types/quiz-draft";
import type { Survey } from "@/types/survey";
import { setQuizImage } from "@/utils/quiz-draft/operations/setQuizImage";
import { isHttpsAddress } from "@/utils/url/isHttpsAddress";

import { toConfig } from "./toConfig";
import { toCopies } from "./toCopies";
import { toDraftAxis } from "./toDraftAxis";
import { toDraftModule } from "./toDraftModule";
import { toDraftOrientation } from "./toDraftOrientation";
import { toDraftQuestion } from "./toDraftQuestion";
import { toImageAssetId } from "./toImageAssetId";

// The quiz's images, by the key of the draft, with what the API names them
// and the digits that end the id of their asset.
const IMAGES = [
  { key: "image.logo", field: "logoUrl", suffix: 0x2_00 },
  { key: "image.banner", field: "imageUrl", suffix: 0x2_01 },
] as const;

// The logo and the banner the quiz has at an https address, as images at an
// address, the way the editor keeps one typed in. Their size is not known.
const withImages = (draft: QuizDraft, survey: Survey): QuizDraft =>
  IMAGES.reduce((result, { key, field, suffix }) => {
    const uri = survey[field];

    return uri && isHttpsAddress(uri)
      ? setQuizImage(result, key, {
          id: toImageAssetId(survey.id, suffix),
          uri,
          mime: QUIZ_IMAGE_URL_MIME,
          width: 1,
          height: 1,
        })
      : result;
  }, draft);

const byId = <Item extends { id: string }>(
  byLanguage: Readonly<Record<string, Survey>>,
  read: (survey: Survey) => readonly Item[],
  id: string,
): Record<string, Item> =>
  Object.fromEntries(
    Object.entries(byLanguage).flatMap(([lang, survey]) => {
      const item = read(survey).find((each) => each.id === id);

      return item ? [[lang, item]] : [];
    }),
  );

// A quiz as the app reads it from the public API, in each of its languages,
// as one quiz draft that keeps the API's ids, so it can be matched back on
// integration: its title and description, its logo and banner, and all its
// parts. A description that only repeats the title is the one the editor
// sends for a quiz without one, so it is left out. Weights are kept
// exactly; nothing is rounded.
export const surveyToQuizDraft = (
  byLanguage: Readonly<Record<string, Survey>>,
  defaultLang: string,
  importedAt: Date,
): QuizDraft => {
  const survey = byLanguage[defaultLang];
  const languages = Object.keys(byLanguage);

  const draft: QuizDraft = {
    schemaVersion: QUIZ_DRAFT_SCHEMA_VERSION,
    id: survey.id,
    revision: 0,
    status: "draft",
    source: {
      kind: "api",
      ref: survey.id,
      importedAt: importedAt.toISOString(),
    },
    languages: {
      default: defaultLang,
      supported: [
        defaultLang,
        ...languages.filter((lang) => lang !== defaultLang),
      ],
    },
    config: toConfig({
      averageFinishTime: survey.averageFinishTime || undefined,
      algorithm: survey.algorithm,
      official: survey.isOfficial || undefined,
    }),
    copies: [
      ...toCopies(
        "title",
        Object.fromEntries(
          Object.entries(byLanguage).map(([lang, each]) => [lang, each.name]),
        ),
      ),
      ...toCopies(
        "description",
        Object.fromEntries(
          Object.entries(byLanguage).map(([lang, each]) => [
            lang,
            each.description === each.name ? undefined : each.description,
          ]),
        ),
      ),
    ],
    assets: [],
    orientations: survey.orientations.map(({ id }, index) =>
      toDraftOrientation(
        byId(byLanguage, (each) => each.orientations, id),
        defaultLang,
        index,
      ),
    ),
    categories: survey.categories.map(({ id, weight, isHidden }, index) => ({
      id,
      position: index,
      config: toConfig({
        importance: weight > 0 ? weight : undefined,
        hidden: isHidden || undefined,
      }),
      copies: toCopies(
        "name",
        Object.fromEntries(
          Object.entries(byId(byLanguage, (each) => each.categories, id)).map(
            ([lang, each]) => [lang, each.name],
          ),
        ),
      ),
    })),
    questions: survey.questions.map(({ id }, index) =>
      toDraftQuestion(
        byId(byLanguage, (each) => each.questions, id),
        defaultLang,
        index,
      ),
    ),
    axes: survey.axes.map(({ id }, index) =>
      toDraftAxis(
        byId(byLanguage, (each) => each.axes, id),
        defaultLang,
        survey.categories,
        index,
      ),
    ),
    resultModules: survey.resultModules.map(({ id }, index) =>
      toDraftModule(
        byId(byLanguage, (each) => each.resultModules, id),
        defaultLang,
        index,
      ),
    ),
  };

  return withImages(draft, survey);
};
