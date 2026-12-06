import flagDe from "@/assets/icons/flag-de.svg";
import flagGb from "@/assets/icons/flag-gb.svg";
import flagPl from "@/assets/icons/flag-pl.svg";
import flagUa from "@/assets/icons/flag-ua.svg";

// The languages an author can add to a quiz, by ISO 639-1 code, in the order
// the editor offers them, each with the flag the editor shows beside its
// name. The name itself comes from the browser (`Intl.DisplayNames`), in the
// language of the interface. A new language is a new row; a language a quiz
// already has but this table does not know (an import) is shown by its code.
export const QUIZ_LANGUAGES: Record<string, { flag: string }> = {
  pl: { flag: flagPl },
  en: { flag: flagGb },
  uk: { flag: flagUa },
  de: { flag: flagDe },
};
