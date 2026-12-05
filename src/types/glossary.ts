import type { MessageDescriptor } from "@lingui/core";

// The words of the quiz editor the glossary explains.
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
  | "quiz-languages";

export interface GlossaryEntry {
  id: GlossaryEntryId;
  term: MessageDescriptor;
  text: MessageDescriptor;
}

// Opens the glossary on one entry, or on the full list.
export type OpenGlossary = (entryId?: GlossaryEntryId) => void;
