import { describe, expect, it } from "vitest";

import { findTranslationConflicts } from "./findTranslationConflicts";

describe("findTranslationConflicts()", () => {
  describe("given a message translated differently in two catalogues", () => {
    it("lists it with each translation and its catalogue", () => {
      expect(
        findTranslationConflicts([
          { name: "one.po", messages: { a: { translation: "Save" } } },
          { name: "two.po", messages: { a: { translation: "Keep" } } },
        ]),
      ).toEqual([
        {
          id: "a",
          translations: [
            { catalogue: "one.po", translation: "Save" },
            { catalogue: "two.po", translation: "Keep" },
          ],
        },
      ]);
    });
  });

  describe("given the same translation, an empty one or an obsolete one", () => {
    it("lists nothing", () => {
      expect(
        findTranslationConflicts([
          {
            name: "one.po",
            messages: {
              a: { translation: "Save" },
              b: { translation: "Old" },
              c: { translation: "" },
            },
          },
          {
            name: "two.po",
            messages: {
              a: { translation: "Save" },
              b: { translation: "Older", obsolete: true },
              c: { translation: "Close" },
            },
          },
        ]),
      ).toEqual([]);
    });
  });
});
