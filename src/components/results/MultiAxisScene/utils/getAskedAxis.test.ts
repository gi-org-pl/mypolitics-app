import { describe, expect, it } from "vitest";

import { getAskedAxis } from "./getAskedAxis";

const OWN = [
  { start: 20, end: 80 },
  { start: 70, end: 30 },
];

describe("getAskedAxis()", () => {
  describe("given two axes", () => {
    it("takes them in turns, first the weaker side of each", () => {
      expect([0, 1, 2, 3, 4].map((index) => getAskedAxis(index, OWN))).toEqual([
        { place: 0, round: 0, side: "start" },
        { place: 1, round: 0, side: "end" },
        { place: 0, round: 1, side: "end" },
        { place: 1, round: 1, side: "start" },
        { place: 0, round: 2, side: "start" },
      ]);
    });
  });
});
