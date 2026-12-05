import type { ResultModuleDraft } from "@/types/quiz-draft";
import type { ResultModule, ResultModuleType } from "@/types/results";

// A result module of the draft as the app's module, in one language: a text
// held in every language becomes the text of `lang`, or of the default one.
export const toAppModule = (
  module: ResultModuleDraft,
  lang: string,
  defaultLang: string,
): ResultModule => ({
  id: module.id,
  type: module.type as ResultModuleType,
  position: module.position,
  column: module.column,
  orientationIds: module.orientationIds,
  axisIds: module.axisIds,
  values: Object.fromEntries(
    module.values.flatMap(({ key, value }) => {
      const read =
        typeof value === "object" ? (value[lang] ?? value[defaultLang]) : value;

      return read === undefined ? [] : [[key, read]];
    }),
  ),
});
