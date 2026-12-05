import type { MessageDescriptor } from "@lingui/core";

// The words the app explains, in one glossary for the whole app: the words of
// making a quiz, and the result modules a participant meets. The editor's
// terms and the results' explanations read the same entries.
export type GlossaryEntryId =
  | "orientation"
  | "orientation-type"
  | "avatar"
  | "symbol"
  | "matching"
  | "answer-weight"
  | "category"
  | "axis"
  | "poles"
  | "compass"
  | "result-module"
  | "quiz-languages"
  | "module-header"
  | "module-ranking"
  | "module-single-axis"
  | "module-two-sided-axis"
  | "module-axis-set"
  | "module-archetype"
  | "module-traits";

// Where an entry belongs, for a page that lists the glossary in sections.
export type GlossaryGroup = "quiz" | "results";

export interface GlossaryEntry {
  id: GlossaryEntryId;
  group: GlossaryGroup;
  term: MessageDescriptor;
  text: MessageDescriptor;
}

// Opens the glossary on one entry, or on the full list.
export type OpenGlossary = (entryId?: GlossaryEntryId) => void;
