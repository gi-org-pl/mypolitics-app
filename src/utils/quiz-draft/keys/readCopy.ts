import type { Copy } from "@/types/quiz-draft";

// A text of an entity in one language. A text missing in that language falls
// back to the quiz's default language, and then to nothing.
export const readCopy = (
  copies: readonly Copy[],
  key: string,
  lang: string,
  defaultLang: string,
): string | undefined =>
  (
    copies.find((copy) => copy.key === key && copy.lang === lang) ??
    copies.find((copy) => copy.key === key && copy.lang === defaultLang)
  )?.value;
