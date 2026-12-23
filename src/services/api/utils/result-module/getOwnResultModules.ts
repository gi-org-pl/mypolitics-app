import {
  TEMPORARY_RESULT_MODULE_LISTS,
  TEMPORARY_RESULT_MODULE_ORIENTATIONS,
} from "@/services/api/temporary-quiz-data";
import type { QuizOrientation } from "@/types/orientation";

import { toSingleLanguageModule } from "./toSingleLanguageModule";
import { toVersionModules } from "./toVersionModules";

// The list the app keeps for a quiz, by its slug, in one language, as the API
// would send it. Empty for a quiz the app has no list for, or no slug. With
// the `orientations` of the version that is read, the list of a quiz whose
// earlier versions have other identifiers is put onto that version.
export const getOwnResultModules = (
  slug: string | undefined,
  language: string,
  orientations: QuizOrientation[] = [],
) => {
  if (slug === undefined || !Object.hasOwn(TEMPORARY_RESULT_MODULE_LISTS, slug))
    return [];

  const modules = TEMPORARY_RESULT_MODULE_LISTS[slug].map((record) =>
    toSingleLanguageModule(record, language),
  );

  return Object.hasOwn(TEMPORARY_RESULT_MODULE_ORIENTATIONS, slug)
    ? toVersionModules(
        modules,
        TEMPORARY_RESULT_MODULE_ORIENTATIONS[slug],
        orientations,
      )
    : modules;
};
