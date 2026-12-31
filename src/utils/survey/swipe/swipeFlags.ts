import {
  SWIPE_DEMO_SEEN_STORAGE_KEY,
  SWIPE_OFF_STORAGE_KEY,
} from "@/constants/storage";
import type { StoredFlag } from "@/types/storage";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { createStoredFlag } from "@/utils/storage/createStoredFlag";

const storedSwipeOff = createStoredFlag(SWIPE_OFF_STORAGE_KEY);

// Only the switch of the options sets it, so each change is told to analytics.
export const swipeOffFlag: StoredFlag = {
  ...storedSwipeOff,
  set: (isOff) => {
    storedSwipeOff.set(isOff);
    sendPosthogEvent("quiz_setting_changed", {
      setting: "swipe",
      value: isOff ? "off" : "on",
    });
  },
};

export const swipeDemoSeenFlag = createStoredFlag(SWIPE_DEMO_SEEN_STORAGE_KEY);
