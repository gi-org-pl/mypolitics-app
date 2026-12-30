import {
  PILL_TAB_CLASS_NAME,
  PILL_TAB_FOCUS_CLASS_NAME,
  PILL_TAB_LIST_CLASS_NAME,
  SELECTED_PILL_TAB_CLASS_NAME,
} from "@/constants/tabs";

// The pills share one row at every width, each 44 px high for a finger and
// white, so that they stand out from the grey of the section. On a phone the
// text is smaller and the pills share the room left by their labels: four fit
// in a window 320 px wide.
const TAB_ROW_CLASS_NAME =
  "flex! w-full! gap-1.5 md:gap-2 [&>[role=tab]]:h-11 [&>[role=tab]]:min-w-0 [&>[role=tab]]:px-0! not-md:[&>[role=tab]]:flex-auto! [&>[role=tab]]:text-sm [&>[role=tab]]:whitespace-nowrap md:[&>[role=tab]]:text-base [&>[role=tab][aria-selected=false]]:bg-white [&>[role=tab][aria-selected=false]:hover]:border-gi-primary!";

export const EDITOR_TABS_CLASS_NAME = `${PILL_TAB_LIST_CLASS_NAME} ${PILL_TAB_CLASS_NAME} ${TAB_ROW_CLASS_NAME} ${SELECTED_PILL_TAB_CLASS_NAME} ${PILL_TAB_FOCUS_CLASS_NAME}`;
