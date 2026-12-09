import { describe, expect, it } from "vitest";

import { createTranslationMemory } from "./createTranslationMemory";
import { findDivergentTranslations } from "./findDivergentTranslations";

const MEMORY = createTranslationMemory([
  { id: "a", translation: "Home page", origin: "src/locales/en/app.po" },
  {
    id: "a",
    translation: "Main page",
    origin: "HEAD:src/locales/en/messages.po",
  },
  { id: "b", translation: "Save", origin: "HEAD:src/locales/en/messages.po" },
  { id: "c", translation: "Old", origin: "MERGE_HEAD:src/locales/en/app.po" },
]);

describe("findDivergentTranslations()", () => {
  describe("given a catalogue during a merge", () => {
    const divergent = findDivergentTranslations(
      {
        a: { translation: "Home page" },
        b: { translation: "Save" },
        c: { translation: "New" },
        d: { translation: "" },
        e: { translation: "Gone", obsolete: true },
      },
      MEMORY,
      "HEAD:",
    );

    it("lists the messages the branch translated differently", () => {
      expect(divergent).toEqual([
        {
          id: "a",
          translation: "Home page",
          other: {
            id: "a",
            translation: "Main page",
            origin: "HEAD:src/locales/en/messages.po",
          },
        },
      ]);
    });
  });
});
