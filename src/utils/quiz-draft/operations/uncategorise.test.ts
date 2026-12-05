import { describe, expect, it } from "vitest";

import { uncategorise } from "./uncategorise";

describe("uncategorise()", () => {
  describe("given an item of that category", () => {
    it("leaves it in none", () => {
      expect(uncategorise({ categoryId: "a" }, "a")).toEqual({
        categoryId: null,
      });
    });
  });

  describe("given an item of another category or of none", () => {
    it("returns it as it is", () => {
      const other = { categoryId: "b" };
      const none = { categoryId: null };

      expect(uncategorise(other, "a")).toBe(other);
      expect(uncategorise(none, "a")).toBe(none);
    });
  });
});
