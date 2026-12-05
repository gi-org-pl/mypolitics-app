import { describe, expect, it } from "vitest";

import { readConfig } from "./readConfig";

describe("readConfig()", () => {
  describe("given a stored value", () => {
    it("returns it", () => {
      expect(
        readConfig("category", [{ key: "importance", value: 2 }], "importance"),
      ).toBe(2);
    });
  });

  describe("given a key that is not stored", () => {
    it("returns the default of the key", () => {
      expect(readConfig("category", [], "importance")).toBe(1);
      expect(readConfig("orientation", [], "avatar.style")).toBe("05");
    });
  });

  describe("given a key with no default that is not stored", () => {
    it("returns nothing", () => {
      expect(readConfig("orientation", [], "color")).toBeUndefined();
    });
  });

  describe("given a stored value of a key no table lists", () => {
    it("returns the stored value", () => {
      expect(
        readConfig("axis", [{ key: "future", value: "x" }], "future"),
      ).toBe("x");
    });
  });
});
