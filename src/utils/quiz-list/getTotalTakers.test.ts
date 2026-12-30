import { describe, expect, it } from "vitest";

import { getTotalTakers } from "./getTotalTakers";

describe("getTotalTakers()", () => {
  describe("given a quiz solved on the old site", () => {
    it("adds those solutions to the ones the API counts", () => {
      expect(getTotalTakers("test-filozoficzny", 5)).toBe(30_005);
      expect(getTotalTakers("test-filozoficzny")).toBe(30_000);
    });
  });

  describe("given any other quiz", () => {
    it.each(["qt-2025", "prezydencki2025", "constructor"])(
      "is what the API counts (%s)",
      (slug) => {
        expect(getTotalTakers(slug, 5)).toBe(5);
        expect(getTotalTakers(slug)).toBeUndefined();
      },
    );
  });
});
