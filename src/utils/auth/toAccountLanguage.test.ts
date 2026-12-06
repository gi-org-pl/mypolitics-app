import { describe, expect, it } from "vitest";

import { toAccountLanguage } from "./toAccountLanguage";

describe("toAccountLanguage()", () => {
  describe("given English", () => {
    it.each(["en", "en-GB", "EN"])("is English for %s", (locale) => {
      expect(toAccountLanguage(locale)).toBe("en");
    });
  });

  describe("given any other language", () => {
    it.each(["pl", "pl-PL", "de", ""])("is Polish for %j", (locale) => {
      expect(toAccountLanguage(locale)).toBe("pl");
    });
  });
});
