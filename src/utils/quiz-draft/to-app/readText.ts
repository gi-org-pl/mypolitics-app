import type { Copy } from "@/types/quiz-draft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

// A text of an entity in one language for the app: missing in that language,
// the default language's; empty, none at all.
export const readText = (
  copies: readonly Copy[],
  key: string,
  lang: string,
  defaultLang: string,
): string | undefined => readCopy(copies, key, lang, defaultLang) || undefined;
