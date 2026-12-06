import { TEMPORARY_RESULT_MODULE_LISTS } from "@/services/api/temporary-quiz-data";

import { toSingleLanguageModule } from "./toSingleLanguageModule";

// The list the app keeps for a quiz, by its slug, in one language, as the API
// would send it. Empty for a quiz the app has no list for, or no slug.
export const getOwnResultModules = (
  slug: string | undefined,
  language: string,
) =>
  slug !== undefined && Object.hasOwn(TEMPORARY_RESULT_MODULE_LISTS, slug)
    ? TEMPORARY_RESULT_MODULE_LISTS[slug].map((record) =>
        toSingleLanguageModule(record, language),
      )
    : [];
