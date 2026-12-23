import { describe, expect, it } from "vitest";

import { FLIGHT_GAP_MS } from "../PointThrow.constants";
import { toPoints } from "./toPoints";

const from = document.createElement("i");
const to = document.createElement("i");

describe("toPoints", () => {
  describe("given an answer that counts for two", () => {
    it("is its points for each of them, one after the other", () => {
      const points = toPoints({
        id: 4,
        from,
        count: 2,
        targets: [{ to, color: "#111111" }, { to }],
      });

      expect(points.map(({ key }) => key)).toEqual([
        "4-0-0",
        "4-0-1",
        "4-1-0",
        "4-1-1",
      ]);
      expect(points.map(({ timing }) => timing.delay)).toEqual([
        0,
        FLIGHT_GAP_MS,
        0,
        FLIGHT_GAP_MS,
      ]);
      expect(points[0].color).toBe("#111111");
    });
  });

  describe("given nothing thrown, or a target that is not there", () => {
    it("is nothing", () => {
      expect(toPoints(null)).toEqual([]);
      expect(
        toPoints({ id: 1, from, count: 2, targets: [{ to: null }] }),
      ).toEqual([]);
    });
  });
});
