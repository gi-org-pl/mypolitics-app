// Only type imports and no alias: `scripts/i18n/fill-translations.mjs` runs
// this file in Node without a bundler.
import type { CatalogueMessages, MemoryEntry } from "../../types/i18n";

// The translations of a catalogue as entries of the translation memory: the
// `current` ones (messages still in the code) or only the `obsolete` ones,
// which Lingui keeps after a message left the code.
export const toMemoryEntries = (
  messages: CatalogueMessages,
  origin: string,
  kind: "current" | "obsolete",
): MemoryEntry[] =>
  Object.entries(messages)
    .filter(
      ([, { translation, obsolete }]) =>
        Boolean(translation) && Boolean(obsolete) === (kind === "obsolete"),
    )
    .map(([id, { translation = "" }]) => ({ id, translation, origin }));
