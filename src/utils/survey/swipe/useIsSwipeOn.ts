import { useSyncExternalStore } from "react";

import { swipeOffFlag } from "./swipeFlags";

// Whether the person wants to answer by swiping: yes, until they switch it
// off in the options of a quiz.
export const useIsSwipeOn = (): boolean =>
  !useSyncExternalStore(swipeOffFlag.subscribe, swipeOffFlag.get, () => false);
