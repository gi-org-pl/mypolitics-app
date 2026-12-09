import { describe, expect, it } from "vitest";

import { readAiId } from "./readAiId";

describe("readAiId()", () => {
  describe("given a text", () => {
    it("answers it trimmed", () => {
      expect(readAiId("  piesi ")).toBe("piesi");
    });

    it("answers nothing for a blank one", () => {
      expect(readAiId("  ")).toBeUndefined();
    });
  });

  describe("given a whole number", () => {
    it("answers it as text", () => {
      expect(readAiId(3)).toBe("3");
    });
  });

  describe("given anything else", () => {
    it.each([
      ["a fraction", 1.5],
      ["an object", { id: "a" }],
      ["null", null],
      ["a boolean", true],
    ])("answers nothing for %s", (_, value) => {
      expect(readAiId(value)).toBeUndefined();
    });
  });
});
