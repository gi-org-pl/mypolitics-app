import { describe, expect, it } from "vitest";

import { isRecord } from "./isRecord";

describe("isRecord()", () => {
  describe("given an object", () => {
    it("answers true, empty or not", () => {
      expect(isRecord({})).toBe(true);
      expect(isRecord({ a: 1 })).toBe(true);
    });
  });

  describe("given anything else", () => {
    it.each([
      ["null", null],
      ["undefined", undefined],
      ["an array", []],
      ["a string", "{}"],
      ["a number", 1],
    ])("answers false for %s", (_, value) => {
      expect(isRecord(value)).toBe(false);
    });
  });
});
