import { STEP_ANSWER_KINDS } from "@/constants/quiz-draft";
import { SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE } from "@/constants/survey";

// The wording of a scale step in one language, as the app reads the step back
// from an answer's text - the first of the language's table that names it,
// with a capital letter. Nothing for an unknown step or a language without a
// table.
export const getStepWording = (
  step: string,
  lang: string,
  tables: Readonly<
    Record<string, ReadonlyMap<string, string>>
  > = SURVEY_SCALE_ANSWER_KINDS_BY_LANGUAGE,
): string | undefined => {
  if (!Object.hasOwn(STEP_ANSWER_KINDS, step) || !Object.hasOwn(tables, lang)) {
    return undefined;
  }

  const kind = STEP_ANSWER_KINDS[step];
  const wording = [...tables[lang]].find(([, each]) => each === kind)?.[0];

  return wording === undefined
    ? undefined
    : wording.charAt(0).toLocaleUpperCase(lang) + wording.slice(1);
};
