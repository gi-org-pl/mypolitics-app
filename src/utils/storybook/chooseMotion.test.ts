import { describe, expect, it } from "vitest";

import { readMotionPaused } from "@/utils/motion/readMotionPaused";

import { chooseMotion } from "./chooseMotion";

describe("chooseMotion()", () => {
  describe.each([true, false])("given %s", (isPaused) => {
    it("makes the choice, and forgets it when the story is left", () => {
      const forget = chooseMotion(isPaused);

      expect(readMotionPaused()).toBe(isPaused);

      forget();
      expect(readMotionPaused()).toBeUndefined();
    });
  });
});
