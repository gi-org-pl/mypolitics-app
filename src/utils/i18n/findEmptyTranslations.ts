// Only type imports and no alias: `scripts/i18n/fill-translations.mjs` runs
// this file in Node without a bundler.
import type { CatalogueMessages } from "../../types/i18n";

// The ids of the messages still in the code that have no translation.
export const findEmptyTranslations = (messages: CatalogueMessages): string[] =>
  Object.entries(messages)
    .filter(([, { translation, obsolete }]) => !obsolete && !translation)
    .map(([id]) => id);
