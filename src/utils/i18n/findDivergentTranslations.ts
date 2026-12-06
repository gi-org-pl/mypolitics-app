// Only type imports and no alias: `scripts/i18n/fill-translations.mjs` runs
// this file in Node without a bundler.
import type {
  CatalogueMessages,
  MemoryEntry,
  TranslationMemory,
} from "../../types/i18n";

// The translations of a catalogue that differ from what the memory found in
// the sources whose origin starts with `originPrefix` - during a merge, the
// branch (`HEAD:`): its author changed the English of a message main also has,
// and the catalogue kept main's. Filling never overwrites a translation, so a
// person picks one.
export const findDivergentTranslations = (
  messages: CatalogueMessages,
  memory: TranslationMemory,
  originPrefix: string,
): { id: string; translation: string; other: MemoryEntry }[] =>
  Object.entries(messages).flatMap(([id, { translation, obsolete }]) => {
    if (obsolete || !translation) {
      return [];
    }

    const other = memory
      .get(id)
      ?.find(
        (entry) =>
          entry.origin.startsWith(originPrefix) &&
          entry.translation !== translation,
      );

    return other ? [{ id, translation, other }] : [];
  });
