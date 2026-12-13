import { describe, expect, it } from "vitest";

import { DEFAULT_ORIENTATION_ICON, getNameIcon } from "./getNameIcon";

describe("getNameIcon()", () => {
  describe("given a name an icon fits", () => {
    it("gives the best match", () => {
      expect(getNameIcon("Niskie podatki")).toBe("fa-coins");
    });
  });

  describe("given a name nothing fits", () => {
    it("gives the star", () => {
      expect(getNameIcon("Xyz")).toBe(DEFAULT_ORIENTATION_ICON);
      expect(DEFAULT_ORIENTATION_ICON).toBe("fa-star");
    });
  });
});
