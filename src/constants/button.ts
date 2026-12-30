import { FOCUS_CLASS_NAME } from "./focus";
import { FORCED_COLORS_BORDER_CLASS_NAME } from "./forced-colors";

// A 48 px pill with a 16 px bold label on one line, over Athena's 40 px
// Button. The 1 px border is part of its 16 px side padding.
export const TALL_BUTTON_CLASS_NAME = `h-12 px-3.75 text-base leading-none font-bold ${FORCED_COLORS_BORDER_CLASS_NAME} ${FOCUS_CLASS_NAME}`;

// The quiet button beside or under a main one: its label alone, on whatever
// it stands on.
export const QUIET_BUTTON_CLASS_NAME = `${TALL_BUTTON_CLASS_NAME} bg-transparent hover:bg-gi-primary/10 active:bg-gi-primary/10`;

// The same pill outlined: Athena's outlined button draws its own border,
// which forced colours keep, so the transparent one above is left out.
export const TALL_OUTLINED_BUTTON_CLASS_NAME = `h-12 px-3.75 text-base leading-none font-bold ${FOCUS_CLASS_NAME}`;

// A 40 px pill with a 14 px bold label, the height of a list's search and
// filters: for a row of buttons in a dense panel.
export const COMPACT_BUTTON_CLASS_NAME = `h-10 px-3.75 text-sm leading-none font-bold ${FOCUS_CLASS_NAME}`;

// A main button that waits for its request stays filled, with Athena's
// spinner, instead of Athena's grey; a quiet one beside it is drawn at 40%.
export const WAITING_BUTTON_CLASS_NAME = "data-[disabled=true]:bg-gi-primary";
export const WAITING_QUIET_BUTTON_CLASS_NAME =
  "data-[disabled=true]:bg-transparent data-[disabled=true]:text-gi-primary data-[disabled=true]:opacity-40";
