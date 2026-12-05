import { describe, expect, it } from "vitest";

import { getLanguageName } from "./getLanguageName";

describe("getLanguageName()", () => {
  describe("given a language code", () => {
    it("names it in the language of the interface", () => {
      expect(getLanguageName("en", "pl")).toBe("angielski");
      expect(getLanguageName("pl", "en")).toBe("Polish");
    });
  });

  describe("given a code the browser cannot name", () => {
    it("returns the code", () => {
      expect(getLanguageName("qq", "pl")).toBe("qq");
    });
  });

  describe("given a code that is not a language code at all", () => {
    it("returns it as it is", () => {
      expect(getLanguageName("not a code", "pl")).toBe("not a code");
    });
  });
});
