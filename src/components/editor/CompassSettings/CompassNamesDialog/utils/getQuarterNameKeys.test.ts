import { describe, expect, it } from "vitest";

import { getQuarterNameKeys } from "./getQuarterNameKeys";

describe("getQuarterNameKeys", () => {
  describe("given a corner and a level", () => {
    it("gives the full and the short slot", () => {
      expect(getQuarterNameKeys("topLeft", "moderate")).toEqual({
        full: "topLeftModerate",
        short: "topLeftModerateShort",
      });
      expect(getQuarterNameKeys("bottomRight", "extreme")).toEqual({
        full: "bottomRightExtreme",
        short: "bottomRightExtremeShort",
      });
    });
  });
});
