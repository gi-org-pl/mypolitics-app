import { describe, expect, it } from "vitest";

import { getStepChoices } from "./getStepChoices";

describe("getStepChoices()", () => {
  describe("given the four steps of the scale", () => {
    it("puts the custom answer in the middle", () => {
      expect(
        getStepChoices([
          "agree_strongly",
          "agree",
          "disagree",
          "disagree_strongly",
        ]),
      ).toEqual([
        "agree_strongly",
        "agree",
        null,
        "disagree",
        "disagree_strongly",
      ]);
    });
  });

  describe("given an odd number of steps or none", () => {
    it("keeps the larger half first, or offers the custom answer alone", () => {
      expect(getStepChoices(["a", "b", "c"])).toEqual(["a", "b", null, "c"]);
      expect(getStepChoices([])).toEqual([null]);
    });
  });
});
