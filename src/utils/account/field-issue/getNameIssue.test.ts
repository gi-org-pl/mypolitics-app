import { describe, expect, it } from "vitest";

import { getNameIssue } from "./getNameIssue";

describe("getNameIssue()", () => {
  describe("given a name of 1 to 64 characters", () => {
    it.each([
      "A",
      "Ala Nowak",
      "a".repeat(64),
      "  Ola  ",
    ])("finds nothing wrong with %j", (name) => {
      expect(getNameIssue(name)).toBeUndefined();
    });
  });

  describe("given nothing but spaces", () => {
    it.each(["", "   "])("says %j is missing", (name) => {
      expect(getNameIssue(name)).toBe("name-missing");
    });
  });

  describe("given more than 64 characters", () => {
    it("says it is too long", () => {
      expect(getNameIssue("a".repeat(65))).toBe("name-too-long");
    });
  });
});
