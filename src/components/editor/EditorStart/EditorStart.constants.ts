import type { DraftCopyPart } from "@/types/quiz-draft";

import type { StartMode } from "./EditorStart.types";

// The ways to start, in the order of the cards. "Z pomocą AI" comes with
// LLM authoring.
export const START_MODES: readonly StartMode[] = ["blank", "copy", "file"];

// The parts "Z innego quizu" offers, in the order of the summary; the
// description, banner and logo last.
export const COPY_PARTS: readonly DraftCopyPart[] = [
  "questions",
  "categories",
  "orientations",
  "axes",
  "resultModules",
  "description",
];

// Ticked when a source is chosen: everything the quiz is built of. The
// description belongs to the other quiz's title, so it is the author's
// choice.
export const DEFAULT_COPY_PARTS: ReadonlySet<DraftCopyPart> = new Set([
  "questions",
  "categories",
  "orientations",
  "axes",
  "resultModules",
]);
