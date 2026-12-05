import { QUIZ_DRAFT_SCHEMA_VERSION } from "@/constants/quiz-draft";
import type { QuizDraft } from "@/types/quiz-draft";
import type { Survey } from "@/types/survey";

import { toConfig } from "./toConfig";
import { toCopies } from "./toCopies";
import { toDraftAxis } from "./toDraftAxis";
import { toDraftModule } from "./toDraftModule";
import { toDraftOrientation } from "./toDraftOrientation";
import { toDraftQuestion } from "./toDraftQuestion";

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
// integration. Weights are kept exactly; nothing is rounded.
export const surveyToQuizDraft = (
  byLanguage: Readonly<Record<string, Survey>>,
  defaultLang: string,
  importedAt: Date,
): QuizDraft => {
  const survey = byLanguage[defaultLang];
  const languages = Object.keys(byLanguage);

  return {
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
    copies: toCopies(
      "title",
      Object.fromEntries(
        Object.entries(byLanguage).map(([lang, each]) => [lang, each.name]),
      ),
    ),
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
};
