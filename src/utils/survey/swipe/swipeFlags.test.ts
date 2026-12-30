import { describe, expect, it } from "vitest";

import {
  SWIPE_DEMO_SEEN_STORAGE_KEY,
  SWIPE_OFF_STORAGE_KEY,
} from "@/constants/storage";

import { swipeDemoSeenFlag, swipeOffFlag } from "./swipeFlags";

describe("the flags of answering by swiping", () => {
  it.each([
    ["swipeOffFlag", swipeOffFlag, SWIPE_OFF_STORAGE_KEY],
    ["swipeDemoSeenFlag", swipeDemoSeenFlag, SWIPE_DEMO_SEEN_STORAGE_KEY],
  ])("keeps %s in the browser under a key of its own", (_, flag, key) => {
    flag.set(true);

    expect(localStorage.getItem(key)).not.toBeNull();
    expect(localStorage).toHaveLength(1);

    flag.set(false);
  });
});
