import { describe, expect, it } from "vitest";

import {
  COMPASS_HALO_AREA,
  COMPASS_REGION_DIRECTIONS,
} from "@/constants/results";
import { getPolygonArea } from "@/utils/compass/geometry/getPolygonArea";
import { getRunningCompass } from "@/utils/running-state/compass/getRunningCompass";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { getCompassRegion } from "./getCompassRegion";
import {
  CONSISTENT_ANSWERS,
  CONTRADICTORY_ANSWERS,
  FEW_COMPASS_ANSWERS,
  toDoneQuestions,
} from "./region.fixtures";

const SEED = "57046c94-27f8-459b-9a4a-5343da31f335";

const getRegion = (
  answers: Parameters<typeof toDoneQuestions>[0],
  seed = SEED,
) => getCompassRegion(identityQuiz, toDoneQuestions(answers), [], seed);

describe("getCompassRegion()", () => {
  describe("given contradictory answers", () => {
    const region = getRegion(CONTRADICTORY_ANSWERS);

    it("gives a region of a fixed number of points, larger than the halo", () => {
      expect(region).toHaveLength(COMPASS_REGION_DIRECTIONS);
      expect(getPolygonArea(region ?? [])).toBeGreaterThan(COMPASS_HALO_AREA);
    });

    it("keeps every point on the map", () => {
      for (const { x, y } of region ?? []) {
        expect(Math.abs(x)).toBeLessThanOrEqual(1);
        expect(Math.abs(y)).toBeLessThanOrEqual(1);
      }
    });

    it("holds the position of the result", () => {
      const done = toDoneQuestions(CONTRADICTORY_ANSWERS);
      const position = getRunningCompass(identityQuiz, done, [])?.trail.at(-1);
      const xs = (region ?? []).map(({ x }) => x);
      const ys = (region ?? []).map(({ y }) => y);

      expect(position).toBeDefined();
      expect(position?.x).toBeGreaterThan(Math.min(...xs));
      expect(position?.x).toBeLessThan(Math.max(...xs));
      expect(position?.y).toBeGreaterThan(Math.min(...ys));
      expect(position?.y).toBeLessThan(Math.max(...ys));
    });
  });

  describe("given the same result twice", () => {
    it("gives the same region", () => {
      expect(getRegion(CONTRADICTORY_ANSWERS)).toEqual(
        getRegion(CONTRADICTORY_ANSWERS),
      );
    });
  });

  describe("given another seed", () => {
    it("gives another region", () => {
      expect(getRegion(CONTRADICTORY_ANSWERS, "another-result")).not.toEqual(
        getRegion(CONTRADICTORY_ANSWERS),
      );
    });
  });

  describe("given answers that all lean the same way", () => {
    it("gives no region: the halo is drawn", () => {
      expect(getRegion(CONSISTENT_ANSWERS)).toBeNull();
    });
  });

  describe("given few compass answers and the other compass questions skipped", () => {
    it("gives a region larger than the halo", () => {
      expect(
        getPolygonArea(getRegion(FEW_COMPASS_ANSWERS) ?? []),
      ).toBeGreaterThan(COMPASS_HALO_AREA);
    });
  });

  describe("given a quiz without a compass", () => {
    it("gives no region", () => {
      expect(
        getCompassRegion(
          { ...identityQuiz, axes: [] },
          toDoneQuestions(CONTRADICTORY_ANSWERS),
          [],
          SEED,
        ),
      ).toBeNull();
    });
  });

  describe("when it runs on the whole identity quiz", () => {
    it("stays within a generous time budget", () => {
      const done = toDoneQuestions(CONTRADICTORY_ANSWERS);
      const start = performance.now();

      getCompassRegion(identityQuiz, done, [], SEED);

      // A few milliseconds in Node on a PC; the bound leaves room for a slow
      // CI runner and only catches an order-of-magnitude regression.
      expect(performance.now() - start).toBeLessThan(500);
    });
  });
});
