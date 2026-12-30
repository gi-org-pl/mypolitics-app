import { describe, expect, it } from "vitest";

import { getScoredTraitIds } from "./getScoredTraitIds";

const FULL = { points: 3, maximum: 3 };
const PARTIAL = { points: 2, maximum: 3 };
const UNFED = { points: 0, maximum: 0 };

describe("getScoredTraitIds()", () => {
  describe("given a score for every trait", () => {
    it("returns the ones that have all their points, in the order given", () => {
      expect(
        getScoredTraitIds(["calm", "brave", "kind"], {
          kind: FULL,
          brave: PARTIAL,
          calm: FULL,
        }),
      ).toEqual(["calm", "kind"]);
    });

    it("returns an empty list when none has them, or nothing feeds a trait", () => {
      expect(
        getScoredTraitIds(["calm", "brave"], { calm: PARTIAL, brave: UNFED }),
      ).toEqual([]);
    });
  });

  describe("given a trait without a score", () => {
    it("still returns the earned ones", () => {
      expect(getScoredTraitIds(["calm", "brave"], { brave: FULL })).toEqual([
        "brave",
      ]);
    });

    it("returns nothing when no other trait is earned", () => {
      expect(getScoredTraitIds(["calm", "brave"], {})).toBeUndefined();
      expect(
        getScoredTraitIds(["calm", "brave"], { brave: PARTIAL }),
      ).toBeUndefined();
    });
  });
});
