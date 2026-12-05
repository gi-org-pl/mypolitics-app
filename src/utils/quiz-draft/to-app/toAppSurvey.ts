import type { QuizDraft } from "@/types/quiz-draft";
import type { Survey } from "@/types/survey";

import { readSetting } from "./readSetting";
import { readText } from "./readText";
import { toAppAxis } from "./toAppAxis";
import { toAppModule } from "./toAppModule";
import { toAppOrientation } from "./toAppOrientation";
import { toAppQuestion } from "./toAppQuestion";

// A quiz draft as the app's quiz, in one language, so that the questionnaire,
// its checkpoints and the result screen run on a draft exactly as they run
// on a quiz from the API - for "Wypróbuj" and the module previews.
export const toAppSurvey = (draft: QuizDraft, lang: string): Survey => {
  const defaultLang = draft.languages.default;
  const byPosition = <Item extends { position: number }>(
    items: readonly Item[],
  ) => [...items].sort((a, b) => a.position - b.position);

  return {
    id: draft.id,
    name: readText(draft.copies, "title", lang, defaultLang),
    isOfficial:
      readSetting<boolean>(draft.config, "official", "boolean") ?? false,
    averageFinishTime: readSetting<number>(
      draft.config,
      "averageFinishTime",
      "number",
    ),
    algorithm: readSetting<string>(draft.config, "algorithm", "string"),
    defaultLanguage: defaultLang,
    supportedLanguages: draft.languages.supported,
    orientations: byPosition(draft.orientations).map((each) =>
      toAppOrientation(each, lang, defaultLang),
    ),
    categories: byPosition(draft.categories).map((category) => ({
      id: category.id,
      name: readText(category.copies, "name", lang, defaultLang),
      weight: readSetting<number>(category.config, "importance", "number") ?? 1,
      isHidden:
        readSetting<boolean>(category.config, "hidden", "boolean") ?? false,
    })),
    axes: byPosition(draft.axes).map((axis) =>
      toAppAxis(axis, draft.categories, lang, defaultLang),
    ),
    questions: byPosition(draft.questions).map((question) =>
      toAppQuestion(question, lang, defaultLang),
    ),
    resultModules: byPosition(draft.resultModules).map((module) =>
      toAppModule(module, lang, defaultLang),
    ),
  };
};
