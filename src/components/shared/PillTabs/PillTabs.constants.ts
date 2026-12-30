import {
  PILL_TAB_CLASS_NAME,
  PILL_TAB_FOCUS_CLASS_NAME,
  PILL_TAB_LIST_CLASS_NAME,
  SELECTED_PILL_TAB_CLASS_NAME,
} from "@/constants/tabs";

// The row: the pills share the width equally, 8 px apart. Each starts from
// 136 px and its label stays on one line, so when the row is too narrow for
// all of them side by side they stand under each other, each as wide as the
// row, instead of cutting a label. A pill is never narrower than its label:
// a label longer than the 136 px sends its pill to a row of its own rather
// than running out over the next pill.
const TAB_ROW_CLASS_NAME =
  "flex! w-full! flex-wrap gap-2 [&>[role=tab]]:min-w-fit [&>[role=tab]]:flex-auto [&>[role=tab]]:basis-34 [&>[role=tab]]:whitespace-nowrap";

// Three short pills in one row on a phone, down to 344 px: they share the
// width from nothing instead of from 136 px, with 8 px of padding at the
// sides. From 768 px up the row is the usual one.
export const COMPACT_PILL_TABS_CLASS_NAME =
  "max-md:[&>[role=tab]]:basis-0 max-md:[&>[role=tab]]:px-2";

export const PILL_TABS_CLASS_NAME = `${PILL_TAB_LIST_CLASS_NAME} ${TAB_ROW_CLASS_NAME} ${PILL_TAB_CLASS_NAME} ${SELECTED_PILL_TAB_CLASS_NAME} ${PILL_TAB_FOCUS_CLASS_NAME}`;
