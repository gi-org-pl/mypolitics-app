import {
  TEMPORARY_RESULT_MODULE_LISTS,
  TEMPORARY_RESULT_MODULE_ORIENTATIONS,
} from "@/services/api/temporary-quiz-data";
import type { QuizOrientation } from "@/types/orientation";

import { toSingleLanguageModule } from "./toSingleLanguageModule";
import { toVersionModules } from "./toVersionModules";

// One of the lists the app keeps, by its key, in one language, as the API
// would send it. Empty for a key the app has no list for, or no key. With
// the `orientations` of the version that is read, the list of a quiz whose
// earlier versions have other identifiers is put onto that version.
export const getOwnResultModules = (
  key: string | undefined,
  language: string,
  orientations: QuizOrientation[] = [],
) => {
  if (key === undefined || !Object.hasOwn(TEMPORARY_RESULT_MODULE_LISTS, key))
    return [];

  const modules = TEMPORARY_RESULT_MODULE_LISTS[key].map((record) =>
    toSingleLanguageModule(record, language),
  );

  return Object.hasOwn(TEMPORARY_RESULT_MODULE_ORIENTATIONS, key)
    ? toVersionModules(
        modules,
        TEMPORARY_RESULT_MODULE_ORIENTATIONS[key],
        orientations,
      )
    : modules;
};
