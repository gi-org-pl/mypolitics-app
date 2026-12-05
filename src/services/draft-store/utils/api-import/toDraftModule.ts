import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { ResultModule } from "@/types/results";

// One result module, read in every language, as a module of the draft. Its
// settings and its texts become the draft's values: a value that is text and
// differs between languages holds each language; any other value is kept
// once.
export const toDraftModule = (
  byLanguage: Readonly<Record<string, ResultModule>>,
  defaultLang: string,
  position: number,
): ResultModuleDraft => {
  const module = byLanguage[defaultLang];
  const languages = Object.keys(byLanguage);
  const valuesByLanguage = Object.fromEntries(
    languages.map((lang) => [
      lang,
      { ...byLanguage[lang].config, ...byLanguage[lang].copies },
    ]),
  );

  return {
    id: module.id,
    type: module.type,
    position,
    column: module.column,
    orientationIds: module.orientationIds,
    axisIds: module.axisIds,
    // Every key of every language: a text may exist in one language only.
    values: [
      ...new Set(
        languages.flatMap((lang) => Object.keys(valuesByLanguage[lang])),
      ),
    ].map((key) => {
      const each = Object.fromEntries(
        languages.map((lang) => [lang, valuesByLanguage[lang][key]]),
      );
      const value =
        each[defaultLang] ??
        Object.values(each).find((one) => one !== undefined);
      const isTranslated =
        languages.some((lang) => typeof each[lang] === "string") &&
        languages.some((lang) => each[lang] !== value);

      return {
        key,
        value: isTranslated
          ? Object.fromEntries(
              Object.entries(each).flatMap(([lang, text]) =>
                typeof text === "string" ? [[lang, text]] : [],
              ),
            )
          : (value as string | number),
      };
    }),
  };
};
