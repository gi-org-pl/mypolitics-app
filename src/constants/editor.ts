import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { QuizDraftTab } from "@/types/quiz-draft";

// How long after the last change the editor saves the draft.
export const DEFAULT_AUTOSAVE_DELAY_MS = 1000;

// The editor's tabs in their order on screen; the open one is in the address
// as `?tab=`, so a reload or a shared link opens the same tab.
export const EDITOR_TABS: readonly QuizDraftTab[] = [
  "basics",
  "questions",
  "results",
];

export const EDITOR_TAB_PARAM = "tab";

export const EDITOR_TAB_LABELS: Record<QuizDraftTab, MessageDescriptor> = {
  basics: msg`Podstawy`,
  questions: msg`Pytania`,
  results: msg`Wyniki`,
};

// Marks the place of an entity in a tab - a question card, an axis row, a
// module - with the entity's id, or the place of a quiz-wide item with the
// code of its issue ("quiz.title"). "Do uzupełnienia" scrolls to it and
// focuses its first field.
export const EDITOR_ENTITY_ATTRIBUTE = "data-editor-entity";

// The notice that drafts are kept only in this browser, once closed, stays
// closed for the rest of the tab's session.
export const EDITOR_LOCAL_NOTICE_STORAGE_KEY =
  "mypolitics:editor-local-notice-closed";

// The id the outline axis of Podstawy goes by in the drag layer: an
// orientation dropped on one of its ends starts a new axis.
export const OUTLINE_AXIS_ID = "new";
