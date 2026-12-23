import { describe, expect, it } from "vitest";
import type { AxisGroup } from "@/components/results/MultiAxisChart/MultiAxisChart.types";
import { createAxisPair } from "@/utils/vitest/createAxisPair";
import { getDrawnGroups } from "./getDrawnGroups";

const economy: AxisGroup = {
  name: "Gospodarka",
  axes: [createAxisPair("economy", "Interwencjonizm", "Wolny rynek", 31, 69)],
};

const system: AxisGroup = {
  name: "Ustrój",
  axes: [createAxisPair("system", "Demokracja", "Autorytaryzm", 60, 40)],
};

describe("getDrawnGroups()", () => {
  describe("given groups with axes", () => {
    it("returns every group, in the given order", () => {
      expect(getDrawnGroups([system, economy])).toEqual([system, economy]);
    });
  });

  describe("given a group with no axes", () => {
    it("leaves it out", () => {
      expect(
        getDrawnGroups([
          { name: "Pusta", axes: [] },
          { name: "Bez osi" } as unknown as AxisGroup,
          null as unknown as AxisGroup,
          economy,
        ]),
      ).toEqual([economy]);
    });
  });

  describe("given groups that are not a list", () => {
    it("returns no groups", () => {
      expect(getDrawnGroups(undefined as unknown as AxisGroup[])).toEqual([]);
      expect(getDrawnGroups({} as unknown as AxisGroup[])).toEqual([]);
    });
  });
});

describe("getDrawnGroups()", () => {
  describe("given a group whose axes behind the headline have no colour of their own", () => {
    it("returns them in the colours of the headline axis", () => {
      const headline = createAxisPair("main", "Progresywizm", "Tradycjonalizm");
      const bare = createAxisPair("peace", "Pacyfizm", "Militaryzm");
      const [group] = getDrawnGroups([
        {
          name: "Światopogląd",
          axes: [
            headline,
            {
              ...bare,
              start: {
                orientation: { ...bare.start.orientation, color: undefined },
              },
              end: {
                orientation: { ...bare.end.orientation, color: undefined },
              },
            },
          ],
        },
      ]);

      expect(group.axes[1].start.orientation.color).toBe(
        headline.start.orientation.color,
      );
      expect(group.axes[1].end.orientation.color).toBe(
        headline.end.orientation.color,
      );
    });
  });
});
