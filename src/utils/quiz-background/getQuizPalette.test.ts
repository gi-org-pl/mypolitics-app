import { describe, expect, it } from "vitest";

import { QUIZ_BACKGROUND_FALLBACK_PALETTE } from "@/constants/quiz-background";

import { getQuizPalette } from "./getQuizPalette";

describe("getQuizPalette()", () => {
  describe("given the colours of a quiz's orientations", () => {
    it("keeps them in order, once each, in upper case", () => {
      expect(
        getQuizPalette("quiz", ["#945ba4", "#4EB96F", "#945BA4", "#0092b8"]),
      ).toEqual(["#945BA4", "#4EB96F", "#0092B8"]);
    });

    it("drops white, black, missing colours and colours that are not hex", () => {
      expect(
        getQuizPalette("quiz", [
          "#ffffff",
          "#000",
          "#FFFEFC",
          undefined,
          "red",
          "#E54C3C",
        ]),
      ).toEqual(["#E54C3C"]);
    });

    it("reads 3-digit colours", () => {
      expect(getQuizPalette("quiz", ["#f80"])).toEqual(["#FF8800"]);
    });
  });

  describe("given a quiz without colours", () => {
    it("returns the brand family, rotated by the slug", () => {
      const palette = getQuizPalette("quiz", []);

      expect([...palette].sort()).toEqual(
        [...QUIZ_BACKGROUND_FALLBACK_PALETTE].sort(),
      );
      expect(getQuizPalette("quiz", ["#ffffff"])).toEqual(palette);
    });

    it("rotates it differently for different slugs", () => {
      const firsts = new Set(
        Array.from(
          { length: 30 },
          (_, index) => getQuizPalette(`q${index}`, [])[0],
        ),
      );

      expect(firsts.size).toBeGreaterThan(1);
    });
  });
});
