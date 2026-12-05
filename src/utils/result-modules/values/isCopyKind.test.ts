import { describe, expect, it } from "vitest";

import { isCopyKind } from "./isCopyKind";

describe("isCopyKind()", () => {
  describe("given a text the author writes in each language", () => {
    it("is a copy", () => {
      expect(isCopyKind({ kind: "localizedText" })).toBe(true);
    });
  });

  describe("given any other kind", () => {
    it.each([
      ["a text", { kind: "text" } as const],
      ["a colour", { kind: "color" } as const],
      [
        "a choice",
        { kind: "choice", choices: ["all"], fallback: "all" } as const,
      ],
      ["a number", { kind: "number", min: 0, max: 1, fallback: 0 } as const],
    ])("is a setting: %s", (_name, definition) => {
      expect(isCopyKind(definition)).toBe(false);
    });
  });
});
