import { describe, expect, it } from "vitest";

import { toPaletteId } from "./toPaletteId";

describe("toPaletteId()", () => {
  describe("given a palette id", () => {
    it("is that id, as a number or as text", () => {
      expect(toPaletteId(22)).toBe(22);
      expect(toPaletteId(" 7 ")).toBe(7);
    });

    it("is none for an id the palette does not have", () => {
      expect(toPaletteId(46)).toBeUndefined();
    });
  });

  describe("given a hex colour", () => {
    it("is the id of the same palette colour, in any case", () => {
      expect(toPaletteId("#4c75b2")).toBe(22);
    });

    it("is none for a colour outside the palette", () => {
      expect(toPaletteId("#123456")).toBeUndefined();
    });
  });

  describe("given nothing", () => {
    it("is none", () => {
      expect(toPaletteId()).toBeUndefined();
      expect(toPaletteId(null)).toBeUndefined();
      expect(toPaletteId("")).toBeUndefined();
    });
  });
});
