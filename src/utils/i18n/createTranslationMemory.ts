// Only type imports and no alias: `scripts/i18n/fill-translations.mjs` runs
// this file in Node without a bundler.
import type { MemoryEntry, TranslationMemory } from "../../types/i18n";

// The translation memory of the given entries, most preferred first: per
// message id each different translation once, with where it was first found.
export const createTranslationMemory = (
  entries: readonly MemoryEntry[],
): TranslationMemory => {
  const memory: TranslationMemory = new Map();

  for (const entry of entries) {
    const known = memory.get(entry.id) ?? [];

    if (!known.some(({ translation }) => translation === entry.translation)) {
      memory.set(entry.id, [...known, entry]);
    }
  }

  return memory;
};
