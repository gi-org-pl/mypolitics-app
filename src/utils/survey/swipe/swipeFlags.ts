import {
  SWIPE_DEMO_SEEN_STORAGE_KEY,
  SWIPE_OFF_STORAGE_KEY,
} from "@/constants/storage";
import { createStoredFlag } from "@/utils/storage/createStoredFlag";

export const swipeOffFlag = createStoredFlag(SWIPE_OFF_STORAGE_KEY);
export const swipeDemoSeenFlag = createStoredFlag(SWIPE_DEMO_SEEN_STORAGE_KEY);
