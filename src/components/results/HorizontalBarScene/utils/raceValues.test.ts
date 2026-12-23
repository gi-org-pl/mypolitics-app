import { describe, expect, it } from "vitest";

import { raceValues } from "./raceValues";

const OWN = [71, 64, 52, 38];

describe("raceValues", () => {
  describe("given no answer", () => {
    it("is the result", () => {
      expect(raceValues(OWN, [])).toEqual(OWN);
    });
  });

  describe("given an answer", () => {
    it("raises everyone it speaks for, and lowers the others", () => {
      expect(raceValues(OWN, [0])).toEqual([47, 76, 68, 25]);
      expect(raceValues(OWN, [3])).toEqual([81, 43, 35, 59]);
    });
  });
});
