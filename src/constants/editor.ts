import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

import type { QuizDraftTab } from "@/types/quiz-draft";

// How long after the last change the editor saves the draft.
export const DEFAULT_AUTOSAVE_DELAY_MS = 1000;

// How long after the last save in the browser the account gets the draft,
// and the longest a stream of saves may hold that back.
export const ACCOUNT_AUTOSAVE_DELAY_MS = 3000;
export const ACCOUNT_AUTOSAVE_MAX_WAIT_MS = 15_000;

// How long the editor waits to try the account again after it did not
// answer: longer after each try, then the last wait over and over.
export const ACCOUNT_RETRY_DELAYS_MS: readonly number[] = [
  5000, 15_000, 30_000, 60_000,
];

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

// Athena's select keeps itself as narrow as its text: as a field of an
// editor form (the orientation form, a module's settings) it takes the
// form's width.
export const EDITOR_SELECT_WRAPPER_CLASS_NAME =
  "flex w-full flex-col [&>div]:block [&>div]:w-full";

// Athena's select as a field of an editor form: 48 px, white, with a
// grey edge, the icon beside the kind's name in regular type.
export const EDITOR_SELECT_CLASS_NAME =
  "h-12 w-full rounded-2xl bg-white hover:bg-gi-ash px-4 text-base leading-5 font-normal ring-1 ring-gi-light-gray-dark ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary [&>svg]:w-3 [&>svg]:shrink-0";

// The options in the open list, in the field's type size.
export const EDITOR_SELECT_LIST_CLASS_NAME =
  "w-full [&_[role=menuitemradio]]:text-base";

// A text field of an editor form (the orientation form, a module's
// settings) over Athena's Input: 48 px, white, a hairline
// grey edge and a 16 px corner, the text in regular 16 px; focused, the edge
// is 2 px of the primary colour. Athena draws the text twice (in the input
// and in a copy over it while the field is not focused): both get the type.
export const EDITOR_INPUT_CLASS_NAME =
  "min-h-12 rounded-2xl border-gi-light-gray-dark px-3.75 transition-colors focus-within:border-gi-primary focus-within:ring-1 focus-within:ring-gi-primary focus-within:ring-inset hover:border-gi-light-gray-dark [&_input]:py-3.5 [&_input]:text-base [&_input]:leading-5 [&_input]:font-normal [&_input]:placeholder:text-gi-primary/50 [&_span]:text-base [&_span]:leading-5";

// The same edge around Athena's TextArea: 16 px text on 22 px lines, 13 px
// above and under it, as wide as its column and growing with its text from
// one line ("Krótki opis") or two ("Długi opis"); Athena's fixed 346 × 122
// px box is replaced. Athena's own label and hint rows are not used: the
// form puts its label above every field.
const EDITOR_TEXT_AREA_CLASS_NAME =
  "field-sizing-content h-auto w-full resize-y rounded-2xl border border-gi-light-gray-dark bg-white px-4 py-3 text-base leading-5.5 text-gi-primary placeholder:text-gi-primary/50 hover:border-gi-light-gray-dark focus:border-gi-primary focus:ring-1 focus:ring-gi-primary focus:ring-inset focus:outline-none";

export const EDITOR_SHORT_TEXT_AREA_CLASS_NAME = `min-h-12 ${EDITOR_TEXT_AREA_CLASS_NAME}`;

export const EDITOR_LONG_TEXT_AREA_CLASS_NAME = `min-h-17.5 ${EDITOR_TEXT_AREA_CLASS_NAME}`;

export const EDITOR_TEXT_AREA_WRAPPER_CLASS_NAME =
  "[&>div]:gap-0 [&>div>div:last-child]:hidden [&>div>p:first-child]:hidden";
