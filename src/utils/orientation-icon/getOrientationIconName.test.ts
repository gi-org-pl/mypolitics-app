import { describe, expect, it } from "vitest";

import { getOrientationIconName } from "./getOrientationIconName";

describe("getOrientationIconName()", () => {
  describe("given English", () => {
    it("gives the English name", () => {
      expect(getOrientationIconName("fa-dove", "en")).toBe("Dove");
    });
  });

  describe("given Polish or any other language", () => {
    it.each(["pl", "de"])("gives the Polish name for %s", (lang) => {
      expect(getOrientationIconName("fa-dove", lang)).toBe("gołąb");
    });
  });
});
