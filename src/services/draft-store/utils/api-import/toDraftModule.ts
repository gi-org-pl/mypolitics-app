import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { ResultModule } from "@/types/results";

// One result module, read in every language, as a module of the draft. A
// value that is text and differs between languages holds each language;
// any other value is kept once.
export const toDraftModule = (
  byLanguage: Readonly<Record<string, ResultModule>>,
  defaultLang: string,
  position: number,
): ResultModuleDraft => {
  const module = byLanguage[defaultLang];
  const languages = Object.keys(byLanguage);

  return {
    id: module.id,
    type: module.type,
    position,
    column: module.column,
    orientationIds: module.orientationIds,
    axisIds: module.axisIds,
    values: Object.entries(module.values).map(([key, value]) => {
      const each = Object.fromEntries(
        languages.map((lang) => [lang, byLanguage[lang].values[key]]),
      );
      const isTranslated =
        typeof value === "string" &&
        languages.some((lang) => each[lang] !== value);

      return {
        key,
        value: isTranslated
          ? Object.fromEntries(
              Object.entries(each).flatMap(([lang, text]) =>
                typeof text === "string" ? [[lang, text]] : [],
              ),
            )
          : value,
      };
    }),
  };
};
