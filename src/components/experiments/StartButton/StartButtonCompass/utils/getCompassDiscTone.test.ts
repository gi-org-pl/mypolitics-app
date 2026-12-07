import { describe, expect, it } from "vitest";

import { getCompassDiscTone } from "./getCompassDiscTone";

describe("getCompassDiscTone()", () => {
  describe("given the round button", () => {
    it("is the colour of the button: white on a dark surface, teal on a light one", () => {
      expect(getCompassDiscTone("round", "dark")).toBe("white");
      expect(getCompassDiscTone("round", "light")).toBe("teal");
    });
  });

  describe("given the pill", () => {
    it("is the colour of the button swapped", () => {
      expect(getCompassDiscTone("pill", "dark")).toBe("teal");
      expect(getCompassDiscTone("pill", "light")).toBe("white");
    });
  });
});
