import { describe, expect, it } from "vitest";

import { SWIPE_LEAVE_MS } from "@/constants/survey-swipe";

import { getLeavingCourse } from "./getLeavingCourse";

const END = SWIPE_LEAVE_MS / 1000;

describe("getLeavingCourse()", () => {
  it.each([0, 900, 9000])(
    "ends out of the screen and never turns back, thrown at %i px/s",
    (speed) => {
      const getWay = getLeavingCourse(400, speed);
      const ways = [0, 0.25, 0.5, 0.75, 1].map((share) => getWay(share * END));

      expect(ways[0]).toBe(0);
      expect(ways[4]).toBeCloseTo(400);
      expect(ways).toEqual([...ways].sort((a, b) => a - b));
    },
  );
});
