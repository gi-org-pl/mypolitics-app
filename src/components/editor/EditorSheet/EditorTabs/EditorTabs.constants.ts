import {
  PILL_TAB_FOCUS_CLASS_NAME,
  PILL_TAB_LIST_CLASS_NAME,
} from "@/constants/tabs";

// Tabs drawn as folder tabs: the open one has the sheet's colour and joins
// the sheet under it. On a phone they share the width; on a computer each is
// as wide as its name, 4 px apart, from the sheet's 24 px edge.
const TAB_CLASS_NAME =
  "[&>[role=tab]]:h-12 [&>[role=tab]]:rounded-t-2xl [&>[role=tab]]:px-2.5 [&>[role=tab]]:py-0 [&>[role=tab]]:leading-4.75 md:[&>[role=tab]]:flex-none md:[&>[role=tab]]:px-6 [&>[role=tab][aria-selected=false]]:text-gi-primary/60 [&>[role=tab][aria-selected=false]:hover]:text-gi-primary [&>[role=tab][aria-selected=true]]:bg-gi-ash forced-colors:[&>[role=tab][aria-selected=true]]:underline";

export const EDITOR_TABS_CLASS_NAME = `${PILL_TAB_LIST_CLASS_NAME} md:gap-1 md:px-6 ${TAB_CLASS_NAME} ${PILL_TAB_FOCUS_CLASS_NAME}`;
