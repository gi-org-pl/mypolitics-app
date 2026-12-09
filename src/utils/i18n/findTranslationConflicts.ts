// Only type imports and no alias: `scripts/i18n/fill-translations.mjs` runs
// this file in Node without a bundler.
import type { CatalogueMessages, TranslationConflict } from "../../types/i18n";

// The messages with different English in different catalogues. The compiled
// catalogue of a language holds one translation per message, so all but one
// of them would be lost without a word.
export const findTranslationConflicts = (
  catalogues: readonly { name: string; messages: CatalogueMessages }[],
): TranslationConflict[] => {
  const byId = new Map<string, TranslationConflict["translations"]>();

  for (const { name, messages } of catalogues) {
    for (const [id, { translation, obsolete }] of Object.entries(messages)) {
      if (translation && !obsolete) {
        byId.set(id, [
          ...(byId.get(id) ?? []),
          { catalogue: name, translation },
        ]);
      }
    }
  }

  return [...byId]
    .filter(
      ([, translations]) =>
        new Set(translations.map(({ translation }) => translation)).size > 1,
    )
    .map(([id, translations]) => ({ id, translations }));
};
