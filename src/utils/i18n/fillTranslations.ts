// Only type imports and no alias: `scripts/i18n/fill-translations.mjs` runs
// this file in Node without a bundler.
import type {
  CatalogueMessages,
  FilledCatalogue,
  MemoryEntry,
  TranslationMemory,
} from "../../types/i18n";

// Fills the empty translations of the messages still in the code with the
// preferred translation of the memory. A translation that is there is never
// changed, and the order of the messages is kept.
export const fillTranslations = (
  messages: CatalogueMessages,
  memory: TranslationMemory,
): FilledCatalogue => {
  const filled: MemoryEntry[] = [];
  const unfilled: string[] = [];
  const ambiguous: string[] = [];

  const next = Object.fromEntries(
    Object.entries(messages).map(([id, message]) => {
      if (message.obsolete || message.translation) {
        return [id, message];
      }

      const [preferred, ...others] = memory.get(id) ?? [];

      if (!preferred) {
        unfilled.push(id);
        return [id, message];
      }

      filled.push(preferred);

      if (others.length > 0) {
        ambiguous.push(id);
      }

      return [id, { ...message, translation: preferred.translation }];
    }),
  );

  return { messages: next, filled, unfilled, ambiguous };
};
