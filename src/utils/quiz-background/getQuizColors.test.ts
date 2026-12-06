import { describe, expect, it } from "vitest";

import { getQuizColors } from "./getQuizColors";

describe("getQuizColors()", () => {
  describe("given the colours of a quiz's orientations", () => {
    it("keeps them in order, once each, in upper case, as 6 digits", () => {
      expect(getQuizColors(["#945ba4", "#4EB96F", "#945BA4", "#f80"])).toEqual([
        "#945BA4",
        "#4EB96F",
        "#FF8800",
      ]);
    });

    it("drops white, black, missing colours and colours that are not hex", () => {
      expect(
        getQuizColors([
          "#ffffff",
          "#000",
          "#FFFEFC",
          undefined,
          "red",
          "#E54C3C",
        ]),
      ).toEqual(["#E54C3C"]);
    });
  });

  describe("given a quiz without colours", () => {
    it("returns none", () => {
      expect(getQuizColors([])).toEqual([]);
      expect(getQuizColors(["#ffffff"])).toEqual([]);
    });
  });
});
