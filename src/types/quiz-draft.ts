import type { MessageDescriptor } from "@lingui/core";
import type { z } from "zod";

import type {
  answerDraftSchema,
  answerEffectSchema,
  assetSchema,
  axisDraftSchema,
  categoryDraftSchema,
  configPairSchema,
  copySchema,
  orientationDraftSchema,
  questionDraftSchema,
  quizDraftSchema,
  resultModuleDraftSchema,
} from "@/services/draft-store/schemas/quizDraft";

export type QuizDraft = z.infer<typeof quizDraftSchema>;
export type OrientationDraft = z.infer<typeof orientationDraftSchema>;
export type CategoryDraft = z.infer<typeof categoryDraftSchema>;
export type QuestionDraft = z.infer<typeof questionDraftSchema>;
export type AnswerDraft = z.infer<typeof answerDraftSchema>;
export type AnswerEffect = z.infer<typeof answerEffectSchema>;
export type AxisDraft = z.infer<typeof axisDraftSchema>;
export type ResultModuleDraft = z.infer<typeof resultModuleDraftSchema>;
export type ResultModuleDraftValue =
  ResultModuleDraft["values"][number]["value"];
export type QuizDraftAsset = z.infer<typeof assetSchema>;
export type ConfigPair = z.infer<typeof configPairSchema>;
export type ConfigValue = ConfigPair["value"];
export type Copy = z.infer<typeof copySchema>;
export type QuizDraftStatus = QuizDraft["status"];

// The entities whose settings and texts are keys. A result module keeps the
// results configuration's own record and table.
export type QuizDraftEntity =
  | "quiz"
  | "orientation"
  | "category"
  | "question"
  | "answer"
  | "axis";

export type QuizDraftKeyKind =
  | "text"
  | "markdown"
  | "color"
  | "url"
  | "boolean"
  | "positiveNumber"
  | "choice"
  | "assetId";

export interface QuizDraftKeyDefinition {
  list: "config" | "copies";
  kind: QuizDraftKeyKind;
  default?: ConfigValue;
  options?: readonly string[]; // the values a choice may hold
  maxLength?: number; // characters, for a text
}

export type QuizDraftKeyTable = Record<string, QuizDraftKeyDefinition>;

export type QuizDraftKeyTables = Record<QuizDraftEntity, QuizDraftKeyTable>;

export interface OrientationKindDefinition {
  label: MessageDescriptor;
  plural: MessageDescriptor;
  icon: string; // an identifier of the app's icon set
}

export interface AxisKindDefinition {
  label: MessageDescriptor;
  sideLimit?: number; // orientations a side takes; none means any number
  sideLabels: { start: MessageDescriptor; end: MessageDescriptor };
  icon: string;
}

export interface QuestionKindDefinition {
  label: MessageDescriptor;
  answerKeys: readonly string[];
}

export interface AnswerStepDefinition {
  label: MessageDescriptor; // also the default text of a new answer
  icon: string;
  defaultWeight: number;
}

// What reading a stored or imported document found and did about it.
export type QuizDraftNoticeCode =
  | "reference-dropped" // an id that the draft does not have
  | "effect-dropped" // a weight of zero or below, or not a number
  | "positions-renumbered"
  | "unknown-key" // kept as it is, for a newer app
  | "invalid-value"; // a value its key would not accept, kept as it is

export interface QuizDraftNotice {
  code: QuizDraftNoticeCode;
  path: string; // where, e.g. "questions.2.answers.0.effects.1"
}

export type QuizDraftReadError =
  | "not-a-draft"
  | "duplicate-id"
  | "version" // not the current version: migrate it first
  | "newer-version" // saved by a newer app: open read-only, never save over it
  | "migration-failed"; // a step threw or is missing: the stored copy is untouched

// A step from version `n` to `n + 1`, keyed by `n`.
export type QuizDraftMigrations = Record<
  number,
  (document: unknown) => Record<string, unknown>
>;

export type QuizDraftReadResult =
  | { ok: true; draft: QuizDraft; notices: QuizDraftNotice[] }
  | { ok: false; error: QuizDraftReadError; version?: number };

// The lists of a draft whose items are moved, added and removed as a whole.
export type DraftList =
  | "orientations"
  | "categories"
  | "questions"
  | "axes"
  | "resultModules";

export type DraftListItem<List extends DraftList> = QuizDraft[List][number];

// What "Z innego quizu" can copy into a new draft: each of the lists, and the
// description with the banner and the logo.
export type DraftCopyPart = DraftList | "description";

export type AxisSide = keyof AxisDraft["sides"];

// What the outline axis of Podstawy starts a new axis with: a title typed,
// a type picked, or an orientation dropped or picked at one of its ends.
export interface NewAxisInput {
  name?: string;
  kind?: string; // "regular" when not picked
  side?: AxisSide;
  orientationId?: string; // put at `side`
}

// Which entity a setting or text belongs to.
export type DraftEntityRef =
  | { entity: "quiz" }
  | { entity: "orientation" | "category" | "question" | "axis"; id: string }
  | { entity: "answer"; questionId: string; id: string };

// The two key lists every entity but a result module has.
export type KeyLists = { config: ConfigPair[]; copies: Copy[] };

export type QuizDraftIssueCode =
  | "quiz.title"
  | "orientations.none"
  | "questions.few"
  | "question.text"
  | "question.answers"
  | "answer.text"
  | "question.unmatched"
  | "axis.side"
  | "modules.none"
  | "header.orientations"
  | "module.references"
  | "limit.questions"
  | "limit.answers"
  | "limit.orientations"
  | "limit.axes"
  | "limit.categories"
  | "limit.modules"
  // What the API found missing or wrong when the quiz was sent for review.
  | "review.translation"
  | "review.language"
  | "review.categories"
  | "review.reference"
  | "review.other";

export type QuizDraftTab = "basics" | "questions" | "results";

// One thing "Do uzupełnienia" lists: what, on which tab, and on which entity,
// so that a click can open the tab and focus the field.
export interface QuizDraftIssue {
  code: QuizDraftIssueCode;
  tab: QuizDraftTab;
  entityId?: string;
  blocking: boolean; // false for a soft limit: it warns, it does not stop sending
}
