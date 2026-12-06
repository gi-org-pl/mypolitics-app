import {
  PILL_TAB_CLASS_NAME,
  PILL_TAB_FOCUS_CLASS_NAME,
  PILL_TAB_LIST_CLASS_NAME,
  SELECTED_PILL_TAB_CLASS_NAME,
} from "@/constants/tabs";

// The pills of the toolbar are 40 px high like its other controls, 8 px
// apart and on one line. On a phone the row is as wide as the toolbar and
// scrolls sideways when the pills do not fit; its scroll bar is hidden, the
// cut pill at the edge says there is more. The focus outline needs the
// room around the pills, so the row keeps 4 px of space on every side and
// takes it back with a negative margin: the pills line up with the search
// and stand 8 px from it, as the other controls do.
const TAB_ROW_CLASS_NAME =
  "-m-1 flex! w-max! max-w-[calc(100%+0.5rem)] flex-nowrap gap-2 overflow-x-auto p-1 [scrollbar-width:none] max-md:w-[calc(100%+0.5rem)]! [&>[role=tab]]:h-10 [&>[role=tab]]:shrink-0 [&>[role=tab]]:py-0 [&>[role=tab]]:whitespace-nowrap";

export const TOOLBAR_TABS_CLASS_NAME = `${PILL_TAB_LIST_CLASS_NAME} ${TAB_ROW_CLASS_NAME} ${PILL_TAB_CLASS_NAME} ${SELECTED_PILL_TAB_CLASS_NAME} ${PILL_TAB_FOCUS_CLASS_NAME}`;
