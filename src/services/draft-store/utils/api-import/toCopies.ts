import type { Copy } from "@/types/quiz-draft";

// The texts of one key in every language that has one. A missing or empty
// text is no copy.
export const toCopies = (
  key: string,
  byLanguage: Readonly<Record<string, string | undefined>>,
): Copy[] =>
  Object.entries(byLanguage).flatMap(([lang, value]) =>
    value ? [{ key, lang, value }] : [],
  );
