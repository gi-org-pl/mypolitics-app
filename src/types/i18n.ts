// A part of the source code whose messages go into one catalogue file
// (`getCatalogueUnits`).
export interface CatalogueUnit {
  // The catalogue's path below `src/locales/{locale}/`, without `.po`,
  // e.g. `components/editor/EditorStart`.
  name: string;
  // The folders and files of the unit, relative to the root of the repository.
  sources: CatalogueSource[];
}

export interface CatalogueSource {
  path: string;
  isDirectory: boolean;
}

// One entry of `catalogs` in `lingui.config.js`.
export interface LinguiCatalogConfig {
  path: string;
  include: string[];
  exclude?: string[];
}

// A message of a catalogue as Lingui reads it from a `.po` file, keyed by the
// message id. Only the fields the translation memory uses.
export interface CatalogueMessage {
  translation?: string;
  obsolete?: boolean;
}

export type CatalogueMessages = Record<string, CatalogueMessage>;

// An English translation found in a catalogue: in the working tree, in a
// commit of a merge, or in a catalogue that no longer belongs to any unit.
export interface MemoryEntry {
  id: string;
  translation: string;
  // Where it was found, for the report: a file, or `<ref>:<file>`.
  origin: string;
}

// The translations known for each message id, the preferred one first.
export type TranslationMemory = Map<string, MemoryEntry[]>;

// The result of filling the empty translations of one catalogue.
export interface FilledCatalogue {
  messages: CatalogueMessages;
  // Ids filled from the memory, with the translation and where it came from.
  filled: MemoryEntry[];
  // Ids still without a translation.
  unfilled: string[];
  // Ids filled while the memory knew more than one translation of them.
  ambiguous: string[];
}

// A message with different English in different catalogues.
export interface TranslationConflict {
  id: string;
  translations: { catalogue: string; translation: string }[];
}
