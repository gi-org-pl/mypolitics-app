import { describe, expect, it } from "vitest";

import { toQuizTag } from "./toQuizTag";

describe("toQuizTag()", () => {
  describe("given the id of a tag", () => {
    it("is that tag", () => {
      expect(toQuizTag("european-union")).toBe("european-union");
    });
  });

  describe("given a text that is not an id of the dictionary, or none", () => {
    it.each([
      "Historia",
      "podatki",
      "",
      null,
      undefined,
    ])("is none for %j", (value) => {
      expect(toQuizTag(value)).toBeUndefined();
    });
  });
});
