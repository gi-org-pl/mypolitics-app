import { describe, expect, it } from "vitest";

import { createTranslationMemory } from "./createTranslationMemory";

describe("createTranslationMemory()", () => {
  describe("given entries of several catalogues", () => {
    const memory = createTranslationMemory([
      { id: "a", translation: "Start", origin: "one.po" },
      { id: "b", translation: "Save", origin: "one.po" },
      { id: "a", translation: "Start", origin: "two.po" },
      { id: "a", translation: "Begin", origin: "three.po" },
    ]);

    it("keeps each different translation once, in the order given", () => {
      expect(memory.get("a")).toEqual([
        { id: "a", translation: "Start", origin: "one.po" },
        { id: "a", translation: "Begin", origin: "three.po" },
      ]);
    });

    it("keeps a message known once", () => {
      expect(memory.get("b")).toEqual([
        { id: "b", translation: "Save", origin: "one.po" },
      ]);
    });
  });
});
