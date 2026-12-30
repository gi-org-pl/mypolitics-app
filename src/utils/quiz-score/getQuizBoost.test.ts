import { describe, expect, it } from "vitest";

import { getQuizBoost } from "./getQuizBoost";

describe("getQuizBoost()", () => {
  describe("given the tags administrators put a quiz forward with", () => {
    it("is the boost of the tag, the largest when there are several", () => {
      expect(getQuizBoost(["listing", "featured"])).toBe(1.25);
      expect(getQuizBoost(["featured", "hero", "listing"])).toBe(1.5);
    });
  });

  describe("given none of them", () => {
    it("changes nothing", () => {
      expect(getQuizBoost(["listing", "edu-partner"])).toBe(1);
      expect(getQuizBoost()).toBe(1);
    });
  });
});
