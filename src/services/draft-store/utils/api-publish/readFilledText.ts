import type { Copy } from "@/types/quiz-draft";
import { readText } from "@/utils/quiz-draft/to-app/readText";
import { isBlank } from "@/utils/text/isBlank";

// A text in one language as the API must hold it - in every language, never
// empty while some language has it: missing or blank there, the default
// language's, then the first language's that has one; in none, empty.
export const readFilledText = (
  copies: readonly Copy[],
  key: string,
  lang: string,
  defaultLang: string,
): string => {
  const filled = copies.filter(
    (copy) => copy.key === key && !isBlank(copy.value),
  );

  return (
    readText(filled, key, lang, lang) ??
    readText(filled, key, defaultLang, defaultLang) ??
    filled[0]?.value ??
    ""
  );
};
