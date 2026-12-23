import type { AnswerDraft } from "@/types/quiz-draft";
import { readSetting } from "@/utils/quiz-draft/to-app/readSetting";
import { readText } from "@/utils/quiz-draft/to-app/readText";
import { isBlank } from "@/utils/text/isBlank";

import { getStepWording } from "./getStepWording";

// The text of an answer in one language: its own text, unless it is blank; a
// stepped answer without one takes its step's wording before the default
// language's text.
// The step itself goes as the answer's type, so the label stays the
// author's.
export const readAnswerText = (
  answer: AnswerDraft,
  lang: string,
  defaultLang: string,
): string => {
  const step = readSetting<string>(answer.config, "step", "string");
  const filled = answer.copies.filter(({ value }) => !isBlank(value));
  const own = (each: string) => readText(filled, "text", each, each);
  const wording = (each: string) =>
    step === undefined ? undefined : getStepWording(step, each);

  return (
    own(lang) ?? wording(lang) ?? own(defaultLang) ?? wording(defaultLang) ?? ""
  );
};
