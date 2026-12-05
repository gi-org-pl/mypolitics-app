import { OWN_RESULT_MODULES } from "@/constants/result-modules";

import { toSingleLanguageModule } from "./toSingleLanguageModule";

// The list the app keeps for a quiz, by its slug, in one language, as the API
// would send it. Empty for a quiz the app has no list for, or no slug.
export const getOwnResultModules = (
  slug: string | undefined,
  language: string,
) =>
  slug !== undefined && Object.hasOwn(OWN_RESULT_MODULES, slug)
    ? OWN_RESULT_MODULES[slug].map((record) =>
        toSingleLanguageModule(record, language),
      )
    : [];
