import type { AnswerDraft } from "@/types/quiz-draft";
import { readSetting } from "@/utils/quiz-draft/to-app/readSetting";
import { readText } from "@/utils/quiz-draft/to-app/readText";

import { getStepWording } from "./getStepWording";

// The text of an answer in one language. In a scale question the app reads a
// step only from a known wording (`getAnswerKind`), so a stepped answer is
// sent with its step's wording wherever the language has one, and its own
// label is given up. In any other question the answer's own text comes
// first; a stepped answer without one takes its step's wording before the
// default language's text.
export const readAnswerText = (
  answer: AnswerDraft,
  lang: string,
  defaultLang: string,
  isScale: boolean,
): string => {
  const step = readSetting<string>(answer.config, "step", "string");
  const own = (each: string) => readText(answer.copies, "text", each, each);
  const wording = (each: string) =>
    step === undefined ? undefined : getStepWording(step, each);

  return (
    (isScale
      ? (wording(lang) ?? own(lang) ?? wording(defaultLang) ?? own(defaultLang))
      : (own(lang) ??
        wording(lang) ??
        own(defaultLang) ??
        wording(defaultLang))) ?? ""
  );
};
