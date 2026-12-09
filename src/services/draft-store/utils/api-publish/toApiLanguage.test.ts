import { describe, expect, it } from "vitest";

import { toApiLanguage } from "./toApiLanguage";

describe("toApiLanguage()", () => {
  describe("given a language the API has under the same code", () => {
    it.each(["pl", "en", "ru"])("keeps %s", (lang) => {
      expect(toApiLanguage(lang)).toBe(lang);
    });
  });

  describe("given Ukrainian by its ISO 639-1 code", () => {
    it("gives the API's code", () => {
      expect(toApiLanguage("uk")).toBe("ua");
    });
  });

  describe("given Ukrainian by the API's code, as an import keeps it", () => {
    it("keeps it", () => {
      expect(toApiLanguage("ua")).toBe("ua");
    });
  });

  describe("given a language the API does not have", () => {
    it.each(["de", "constructor", ""])("gives nothing for %j", (lang) => {
      expect(toApiLanguage(lang)).toBeUndefined();
    });
  });
});
