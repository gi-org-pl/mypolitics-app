import { describe, expect, it } from "vitest";

import { unquote } from "./unquote";

describe("unquote()", () => {
  describe("given a text in a pair of quotes", () => {
    it.each([
      ['"1.0"', "1.0"],
      ["'2023-09-17'", "2023-09-17"],
      ['""', ""],
    ])("takes them off %s", (text, expected) => {
      expect(unquote(text)).toBe(expected);
    });
  });

  describe("given a text without one matching pair", () => {
    it.each([
      "1.0",
      '"1.0',
      "\"1.0'",
      'Serwis "myPolitics"',
      '"',
    ])("leaves %s as it is", (text) => {
      expect(unquote(text)).toBe(text);
    });
  });
});
