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

  describe("given no group", () => {
    it("places nobody", () => {
      expect(getOtherPositions()).toBeUndefined();
    });
  });
});
