import type { TranslatableText } from "@/types/survey-publish";

import { toApiLanguage } from "./toApiLanguage";

// A text in every language of the quiz, under the API's language codes. A
// language the API does not have is left out: the payload is refused before.
export const toTranslatableText = (
  languages: readonly string[],
  read: (lang: string) => string,
): TranslatableText =>
  Object.fromEntries(
    languages.flatMap((lang) => {
      const apiLanguage = toApiLanguage(lang);

      return apiLanguage === undefined ? [] : [[apiLanguage, read(lang)]];
    }),
  );
