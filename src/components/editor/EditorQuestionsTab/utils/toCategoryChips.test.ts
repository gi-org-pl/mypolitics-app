import { describe, expect, it } from "vitest";

import { toCategoryChips } from "./toCategoryChips";

describe("toCategoryChips()", () => {
  describe("given categories and questions", () => {
    it("makes a chip per category, in order, with its number of questions", () => {
      expect(
        toCategoryChips(
          [
            { id: "c1", name: "Transport" },
            { id: "c2", name: "Finanse" },
            { id: "c3", name: "" },
          ],
          [
            { categoryId: "c2" },
            { categoryId: "c2" },
            { categoryId: "c1" },
            { categoryId: null },
          ],
        ),
      ).toEqual([
        { id: "c1", name: "Transport", count: 1 },
        { id: "c2", name: "Finanse", count: 2 },
        { id: "c3", name: "", count: 0 },
      ]);
    });
  });

  describe("given no categories", () => {
    it("makes no chip", () => {
      expect(toCategoryChips([], [{ categoryId: null }])).toEqual([]);
    });
  });
});
