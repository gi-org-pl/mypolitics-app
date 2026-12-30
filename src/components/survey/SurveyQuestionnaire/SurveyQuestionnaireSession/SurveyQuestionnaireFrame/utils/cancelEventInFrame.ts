import type { SyntheticEvent } from "react";

import { cancelEvent } from "@/utils/event/cancelEvent";

// Cancels an event of the frame that is locked. A dialog opened from a
// control of the frame is drawn elsewhere in the page but stays its child for
// React, and its events are not cancelled: the lock is for the frame as it is
// drawn.
export const cancelEventInFrame = (event: SyntheticEvent): void => {
  if (event.currentTarget.contains(event.target as Node)) cancelEvent(event);
};
