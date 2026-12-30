import { describe, expect, it } from "vitest";

import { getSampleRanking } from "./getSampleRanking";

describe("getSampleRanking()", () => {
  describe("given the results of a quiz among the poles of its axes", () => {
    it("gives each result its share, in order, and leaves the poles out", () => {
      const ranking = getSampleRanking({
        orientations: [
          { id: "pole", type: "compass" },
          { id: "first", type: "identity" },
          { id: "second", type: "ideology" },
        ],
      });

      expect(
        ranking.map(({ orientation, value }) => [orientation.id, value]),
      ).toEqual([
        ["first", 38],
        ["second", 27],
      ]);
    });
  });
});
