import { describe, expect, it } from "vitest";

import { toUniqueAnchor } from "./toUniqueAnchor";

describe("toUniqueAnchor()", () => {
  describe("given a slug the document does not use yet", () => {
    it("returns the slug and records it", () => {
      const used = new Set<string>();

      expect(toUniqueAnchor("prawa-uzytkownika", used)).toBe(
        "prawa-uzytkownika",
      );
      expect(used.has("prawa-uzytkownika")).toBe(true);
    });
  });

  describe("given a slug that is already used", () => {
    it("adds the next free number", () => {
      const used = new Set<string>();

      expect(toUniqueAnchor("cele", used)).toBe("cele");
      expect(toUniqueAnchor("cele", used)).toBe("cele-2");
      expect(toUniqueAnchor("cele", used)).toBe("cele-3");
    });
  });

  describe("given an empty slug", () => {
    it("falls back to a generic anchor", () => {
      const used = new Set<string>();

      expect(toUniqueAnchor("", used)).toBe("section");
      expect(toUniqueAnchor("", used)).toBe("section-2");
    });
  });
});
