import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";

import type { NolanPole } from "../../../../NolanChart.types";
import { getSideMembers } from "./getSideMembers";

const left = createOrientation("left", "Interwencjonizm");
const green = createOrientation("green", "Ekologia");
const unions = createOrientation("unions", "Związki zawodowe");

describe("getSideMembers()", () => {
  describe("given a pole with the orientations of its side", () => {
    it("orders them by pull, the furthest first, keeping the order of equal pulls", () => {
      const pole: NolanPole = {
        entry: { orientation: left, value: 80 },
        members: [
          { orientation: left, value: 50, pull: 20 },
          { orientation: green, value: 100, pull: 40 },
          { orientation: unions, value: 50, pull: 20 },
        ],
      };

      expect(
        getSideMembers(pole).map(({ orientation }) => orientation.id),
      ).toEqual(["green", "left", "unions"]);
    });

    it("puts an orientation without a pull last", () => {
      const pole: NolanPole = {
        entry: { orientation: left },
        members: [
          { orientation: left },
          { orientation: green, value: 100, pull: 10 },
        ],
      };

      expect(
        getSideMembers(pole).map(({ orientation }) => orientation.id),
      ).toEqual(["green", "left"]);
    });

    it("leaves the pole's list as it is", () => {
      const members = [
        { orientation: left, pull: 0 },
        { orientation: green, pull: 10 },
      ];

      getSideMembers({ entry: { orientation: left }, members });

      expect(members[0].orientation).toBe(left);
    });
  });

  describe("given a pole without the orientations of its side", () => {
    it("lists its entry's orientation, pulling by the whole value of the side", () => {
      expect(
        getSideMembers({ entry: { orientation: left, value: 51 } }),
      ).toEqual([{ orientation: left, value: 51, pull: 51 }]);
    });
  });
});
