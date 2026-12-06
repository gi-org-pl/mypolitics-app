import type { Copy } from "@/types/quiz-draft";
import { readText } from "@/utils/quiz-draft/to-app/readText";

const NOT_BLANK_PATTERN = /\S/;

// A text in one language as the API must hold it - in every language, never
// empty while some language has it: missing or empty there, the default
// language's, then the first language's that has one; in none, empty.
export const readFilledText = (
  copies: readonly Copy[],
  key: string,
  lang: string,
  defaultLang: string,
): string =>
  readText(copies, key, lang, lang) ??
  readText(copies, key, defaultLang, defaultLang) ??
  copies.find((copy) => copy.key === key && NOT_BLANK_PATTERN.test(copy.value))
    ?.value ??
  "";
