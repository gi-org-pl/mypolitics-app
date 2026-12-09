import type { DraftList, QuizDraft } from "@/types/quiz-draft";

// Why a reply of an AI assistant cannot become a draft.
// - empty: nothing was pasted
// - too-large: longer than the editor reads
// - no-json: no JSON object in the text
// - not-json: the JSON does not parse
// - not-a-quiz: JSON, but not a quiz draft (not an object, a list that is not a list)
// - newer-version: written for a newer version of the draft than this app reads
// - duplicate-id: two orientations, categories or axes share an id
// - unknown-orientation, unknown-category, unknown-axis: a reference to an
//   id the reply does not have
// - unknown-value: a kind, type, column or choice the editor does not know
// - invalid-field: a field of the wrong type or format
export type AiReplyProblemCode =
  | "empty"
  | "too-large"
  | "no-json"
  | "not-json"
  | "not-a-quiz"
  | "newer-version"
  | "duplicate-id"
  | "unknown-orientation"
  | "unknown-category"
  | "unknown-axis"
  | "unknown-value"
  | "invalid-field";

// Where in the reply: an item of a list, and an answer of a question.
export interface AiReplyPlace {
  list: DraftList;
  index: number; // from 0
  answer?: number; // from 0, an answer of the question at `index`
}

export interface AiReplyProblem {
  code: AiReplyProblemCode;
  place?: AiReplyPlace; // none: the quiz itself, or the text as a whole
  field?: string; // the field or key, e.g. "kind", "sides.start", "color"
  value?: string; // what the reply wrote there, cut short
}

export type AiReplyRead =
  | { ok: true; draft: QuizDraft; skipped: number } // skipped: settings the reply may not set, or no table knows
  | { ok: false; problems: AiReplyProblem[] };

// What reading the parts of a reply shares: the new ids of what can be
// pointed at, the quiz's default language, and what went wrong so far.
export interface AiReplyContext {
  ids: Record<"orientations" | "categories" | "axes", Map<string, string>>;
  lang: string;
  problems: AiReplyProblem[];
  skipped: { count: number };
  createId: () => string;
}
