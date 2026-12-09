import { afterEach, describe, expect, it } from "vitest";

import { isMotionPaused } from "./isMotionPaused";
import { setMotionPaused } from "./setMotionPaused";

describe("isMotionPaused()", () => {
  afterEach(() => window.localStorage.clear());

  describe("given nothing stopped", () => {
    it("is false", () => {
      expect(isMotionPaused()).toBe(false);
    });
  });

  describe("when the visitor stops the movement", () => {
    it("is true until they start it again", () => {
      setMotionPaused(true);
      expect(isMotionPaused()).toBe(true);

      setMotionPaused(false);
      expect(isMotionPaused()).toBe(false);
    });
  });
});
