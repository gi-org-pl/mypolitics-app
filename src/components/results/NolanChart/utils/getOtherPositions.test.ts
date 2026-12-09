import { describe, expect, it } from "vitest";

import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { getOtherPositions } from "./getOtherPositions";

const friendA = createOrientation("friend-a", "Znajomy A", { type: "person" });
const friendB = createOrientation("friend-b", "Znajomy B", { type: "person" });
const values = { start: 70, end: 30 };

describe("getOtherPositions()", () => {
  describe("given a group", () => {
    it("places everyone with a position, in order", () => {
      expect(
        getOtherPositions([
          { orientation: friendA, horizontal: values, vertical: values },
          { orientation: friendB, horizontal: values, vertical: values },
        ]),
      ).toEqual([
        { orientation: friendA, position: getNolanPosition(values, values) },
        { orientation: friendB, position: getNolanPosition(values, values) },
      ]);
    });
  });

  describe("given someone with a region", () => {
    it("hands their region along with their point", () => {
      const region = [
        { x: 0.2, y: 0.1 },
        { x: 0.1, y: 0.3 },
        { x: -0.1, y: 0.1 },
      ];

      expect(
        getOtherPositions([
          {
            orientation: friendA,
            horizontal: values,
            vertical: values,
            region,
          },
        ]),
      ).toEqual([
        {
          orientation: friendA,
          position: getNolanPosition(values, values),
          region,
        },
      ]);
    });
  });

  describe("given no group", () => {
    it("places nobody", () => {
      expect(getOtherPositions()).toBeUndefined();
    });
  });
});
