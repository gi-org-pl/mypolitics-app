import { describe, expect, it } from "vitest";

import { getPanelFade } from "./getPanelFade";

describe("getPanelFade()", () => {
  describe("given a card with blocks", () => {
    it.each([
      ["the whole panel without a programme", 0, "0px"],
      ["the part above the signs of one programme", 1, "92px"],
      ["the part above the signs of two programmes", 2, "152px"],
    ])("fades over %s", (_, programmes, foot) => {
      expect(getPanelFade(true, programmes)).toEqual({
        start: `calc((100% - ${foot}) * 0.55)`,
        end: `calc((100% - ${foot}) * 1)`,
      });
    });
  });

  describe("given a card with the identity alone", () => {
    it("stays dark under its text", () => {
      expect(getPanelFade(false, 0)).toEqual({
        start: "calc((100% - 0px) * 0.75)",
        end: "calc((100% - 0px) * 0.92)",
      });
    });

    it("stays dark for longer above the signs of a programme", () => {
      expect(getPanelFade(false, 1)).toEqual({
        start: "calc((100% - 92px) * 0.8)",
        end: "calc((100% - 92px) * 0.92)",
      });
    });
  });
});
