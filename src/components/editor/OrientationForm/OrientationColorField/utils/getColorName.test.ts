import { describe, expect, it } from "vitest";

import { getColorName } from "./getColorName";

describe("getColorName()", () => {
  describe("given a palette colour", () => {
    it("is its name in the palette, also for the palette's hex", () => {
      expect(getColorName(22).message).toBe("Niebieski");
      expect(getColorName("#4C75B2").message).toBe("Niebieski");
    });
  });

  describe("given a colour from outside the palette", () => {
    it("is a colour of its own", () => {
      expect(getColorName("#123456").message).toBe("Własny kolor");
    });
  });

  describe("given no colour the app can draw", () => {
    it("is no colour", () => {
      expect(getColorName("").message).toBe("Brak koloru");
      expect(getColorName("#FFFFFF").message).toBe("Brak koloru");
    });
  });
});
