import { describe, expect, it } from "vitest";

import { isQuizSpecialTag } from "./isQuizSpecialTag";

describe("isQuizSpecialTag()", () => {
  describe("given a special tag of the app", () => {
    it.each([
      "listing",
      "hero",
      "featured",
      "edu-programme",
      "edu-partner",
      "research-probe",
    ])("knows %s", (tag) => {
      expect(isQuizSpecialTag(tag)).toBe(true);
    });
  });

  describe("given anything else", () => {
    it.each(["politics", "toString", "", undefined, 1])(
      "does not take %s for one",
      (tag) => {
        expect(isQuizSpecialTag(tag)).toBe(false);
      },
    );
  });
});
