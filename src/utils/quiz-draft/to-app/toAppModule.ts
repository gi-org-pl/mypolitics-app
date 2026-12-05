import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import type { ResultModuleDraft } from "@/types/quiz-draft";
import type {
  ResultModule,
  ResultModuleType,
  ResultModuleValue,
} from "@/types/results";
import { isCopyKind } from "@/utils/result-modules/values/isCopyKind";

// Whether a value of the draft is a text of the module: one held per
// language, or one under a key whose kind is a text.
const isCopy = (key: string, value: unknown): boolean =>
  typeof value === "object" ||
  (Object.hasOwn(RESULT_MODULE_VALUE_DEFINITIONS, key) &&
    isCopyKind(
      RESULT_MODULE_VALUE_DEFINITIONS[
        key as keyof typeof RESULT_MODULE_VALUE_DEFINITIONS
      ],
    ));

// A result module of the draft as the app's module, in one language: a text
// held in every language becomes the text of `lang`, or of the default one.
// The texts go to the module's copies and every other value to its config.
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
  config: Object.fromEntries(
    module.values.flatMap(({ key, value }): [string, ResultModuleValue][] =>
      isCopy(key, value) || typeof value === "object" ? [] : [[key, value]],
    ),
  ),
  copies: Object.fromEntries(
    module.values.flatMap(({ key, value }): [string, string][] => {
      if (!isCopy(key, value)) return [];

      const read =
        typeof value === "object" ? (value[lang] ?? value[defaultLang]) : value;

      return typeof read === "string" ? [[key, read]] : [];
    }),
  ),
});
