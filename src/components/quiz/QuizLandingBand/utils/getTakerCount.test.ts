import { describe, expect, it } from "vitest";

import { getTakerCount } from "./getTakerCount";

describe("getTakerCount()", () => {
  describe("given a count of a thousand or more", () => {
    it("rounds it down to whole thousands", () => {
      expect(getTakerCount(397_728)).toBe(397_000);
      expect(getTakerCount(1000)).toBe(1000);
      expect(getTakerCount(1999)).toBe(1000);
    });
  });

  describe("given fewer than a thousand or no count", () => {
    it("returns nothing", () => {
      expect(getTakerCount(999)).toBeUndefined();
      expect(getTakerCount(0)).toBeUndefined();
      expect(getTakerCount()).toBeUndefined();
    });
  });
});
