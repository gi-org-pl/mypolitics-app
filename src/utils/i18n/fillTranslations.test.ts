import { describe, expect, it } from "vitest";

import { createTranslationMemory } from "./createTranslationMemory";
import { fillTranslations } from "./fillTranslations";

const MEMORY = createTranslationMemory([
  { id: "a", translation: "Start", origin: "HEAD:old.po" },
  { id: "b", translation: "Save", origin: "one.po" },
  { id: "b", translation: "Keep", origin: "two.po" },
  { id: "c", translation: "Other", origin: "one.po" },
]);

describe("fillTranslations()", () => {
  describe("given a catalogue with empty and filled translations", () => {
    const result = fillTranslations(
      {
        c: { translation: "Mine" },
        a: { translation: "" },
        b: {},
        d: { translation: "" },
        e: { obsolete: true },
      },
      MEMORY,
    );

    it("fills the empty ones with the preferred translation, in the same order", () => {
      expect(result.messages).toEqual({
        c: { translation: "Mine" },
        a: { translation: "Start" },
        b: { translation: "Save" },
        d: { translation: "" },
        e: { obsolete: true },
      });
      expect(Object.keys(result.messages)).toEqual(["c", "a", "b", "d", "e"]);
    });

    it("never changes a translation that is there", () => {
      expect(result.messages.c).toEqual({ translation: "Mine" });
    });

    it("reports what it filled, and from where", () => {
      expect(result.filled).toEqual([
        { id: "a", translation: "Start", origin: "HEAD:old.po" },
        { id: "b", translation: "Save", origin: "one.po" },
      ]);
    });

    it("reports what the memory had more than one translation of", () => {
      expect(result.ambiguous).toEqual(["b"]);
    });

    it("reports what it could not fill, leaving obsolete messages alone", () => {
      expect(result.unfilled).toEqual(["d"]);
    });
  });
});
