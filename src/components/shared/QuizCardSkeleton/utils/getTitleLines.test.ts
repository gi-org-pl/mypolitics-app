import { describe, expect, it } from "vitest";

import { TITLE_WIDTHS } from "../QuizCardSkeleton.constants";
import { getTitleLines } from "./getTitleLines";

describe("getTitleLines()", () => {
  describe("given a name of one line", () => {
    it("has the width of the card's place in the list", () => {
      expect(getTitleLines(1, 1)).toEqual([TITLE_WIDTHS[1]]);
    });

    it("starts the widths again after the last one", () => {
      expect(getTitleLines(TITLE_WIDTHS.length, 1)).toEqual([TITLE_WIDTHS[0]]);
    });
  });

  describe("given a name of several lines", () => {
    it("fills all of them but the last", () => {
      expect(getTitleLines(0, 3)).toEqual([
        "w-full",
        "w-full",
        TITLE_WIDTHS[0],
      ]);
    });
  });
});
