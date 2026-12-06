import { describe, expect, it } from "vitest";

import { getPoleNameKey } from "./getPoleNameKey";

describe("getPoleNameKey", () => {
  describe("given the start of the horizontal axis", () => {
    it("names it by level", () => {
      expect(getPoleNameKey("horizontal", "start", "moderate")).toBe(
        "horizontalStartModerate",
      );
    });
  });

  describe("given the end of the vertical axis", () => {
    it("names it by level", () => {
      expect(getPoleNameKey("vertical", "end", "extreme")).toBe(
        "verticalEndExtreme",
      );
    });
  });
});
