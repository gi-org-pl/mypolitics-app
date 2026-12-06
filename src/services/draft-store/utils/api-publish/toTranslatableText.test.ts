import { describe, expect, it } from "vitest";

import { toTranslatableText } from "./toTranslatableText";

describe("toTranslatableText()", () => {
  describe("given the languages of a quiz", () => {
    it("reads each one under the API's code", () => {
      expect(
        toTranslatableText(["pl", "uk", "en"], (lang) => `text ${lang}`),
      ).toEqual({ pl: "text pl", ua: "text uk", en: "text en" });
    });
  });

  describe("given a language the API does not have", () => {
    it("leaves it out", () => {
      expect(toTranslatableText(["pl", "de"], (lang) => lang)).toEqual({
        pl: "pl",
      });
    });
  });
});
