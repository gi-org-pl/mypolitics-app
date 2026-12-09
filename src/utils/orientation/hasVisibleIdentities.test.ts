import { describe, expect, it } from "vitest";

import { hasVisibleIdentities } from "./hasVisibleIdentities";

describe("hasVisibleIdentities()", () => {
  describe("given an identity that is shown", () => {
    it("returns true", () => {
      expect(
        hasVisibleIdentities([{ type: "ideology" }, { type: "identity" }]),
      ).toBe(true);
    });
  });

  describe("given only hidden identities or other types", () => {
    it("returns false", () => {
      expect(
        hasVisibleIdentities([
          { type: "identity", isHidden: true },
          { type: "party" },
        ]),
      ).toBe(false);
      expect(hasVisibleIdentities([])).toBe(false);
    });
  });
});
