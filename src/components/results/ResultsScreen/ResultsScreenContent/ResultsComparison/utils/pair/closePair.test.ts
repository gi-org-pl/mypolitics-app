import { describe, expect, it } from "vitest";

import { groupComparison, moduleTaker } from "../../ResultsComparison.fixtures";
import { closePair } from "./closePair";
import { openPair } from "./openPair";

describe("closePair()", () => {
  describe("given an open pair", () => {
    it("goes back to the group as it was", () => {
      expect(closePair(openPair(groupComparison, 1, 2, moduleTaker))).toEqual(
        groupComparison,
      );
    });
  });

  describe("given no open pair", () => {
    it("changes nothing", () => {
      expect(closePair(groupComparison)).toBe(groupComparison);
    });
  });
});
