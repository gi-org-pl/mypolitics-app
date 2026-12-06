import { describe, expect, it } from "vitest";

import { toCategoryTab } from "./toCategoryTab";

describe("toCategoryTab()", () => {
  describe("given the value of a tab", () => {
    it("gives that tab", () => {
      expect(toCategoryTab("social")).toBe("social");
    });
  });

  describe("given an unknown value", () => {
    it("gives the tab of all quizzes", () => {
      expect(toCategoryTab("sport")).toBe("all");
    });
  });
});
