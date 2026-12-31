import { describe, expect, it, vi } from "vitest";

import {
  SWIPE_DEMO_SEEN_STORAGE_KEY,
  SWIPE_OFF_STORAGE_KEY,
} from "@/constants/storage";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

import { swipeDemoSeenFlag, swipeOffFlag } from "./swipeFlags";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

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

  it("tells each change of the option, and nothing of the demo", () => {
    vi.mocked(sendPosthogEvent).mockClear();

    swipeOffFlag.set(true);
    swipeOffFlag.set(false);
    swipeDemoSeenFlag.set(true);

    expect(vi.mocked(sendPosthogEvent).mock.calls).toEqual([
      ["quiz_setting_changed", { setting: "swipe", value: "off" }],
      ["quiz_setting_changed", { setting: "swipe", value: "on" }],
    ]);

    swipeDemoSeenFlag.set(false);
  });
});
