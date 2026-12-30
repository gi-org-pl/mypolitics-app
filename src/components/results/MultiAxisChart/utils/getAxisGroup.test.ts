import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import { getAxisGroup } from "./getAxisGroup";

const axis = {
  id: "economy",
  start: { orientation: createOrientation("left", "Lewica"), value: 40 },
  end: { orientation: createOrientation("right", "Prawica"), value: 60 },
};
const friendA = createOrientation("friend-a", "Znajomy A");
const friendB = createOrientation("friend-b", "Znajomy B");

describe("getAxisGroup()", () => {
  describe("given a group", () => {
    it("gives the values of the axis of everyone who has one, in order", () => {
      expect(
        getAxisGroup(axis, [
          {
            orientation: friendA,
            values: { economy: { value: 30, endValue: 70 } },
          },
          {
            orientation: friendB,
            values: { other: { value: 50, endValue: 50 } },
          },
          {
            orientation: friendB,
            values: { economy: { value: 70, endValue: 10 } },
          },
        ]),
      ).toEqual([
        { orientation: friendA, value: 30, endValue: 70 },
        { orientation: friendB, value: 70, endValue: 10 },
      ]);
    });
  });

  describe("given no group", () => {
    it("gives nothing", () => {
      expect(getAxisGroup(axis)).toBeUndefined();
      expect(getAxisGroup(axis, [])).toBeUndefined();
    });
  });
});
