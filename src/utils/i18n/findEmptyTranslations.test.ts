import { describe, expect, it } from "vitest";

import { findEmptyTranslations } from "./findEmptyTranslations";

describe("findEmptyTranslations()", () => {
  describe("given messages with and without English", () => {
    it("lists those of the code without it", () => {
      expect(
        findEmptyTranslations({
          a: { translation: "Start" },
          b: { translation: "" },
          c: {},
          d: { obsolete: true },
        }),
      ).toEqual(["b", "c"]);
    });
  });
});
