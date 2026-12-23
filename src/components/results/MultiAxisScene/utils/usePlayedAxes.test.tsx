import { describe, expect, it } from "vitest";

import type { ResolvedAxisGroup } from "@/types/results";
import {
  SCENE_MULTI_AXIS,
  SCENE_ONE_GROUP,
} from "@/utils/module-scene/sceneModules.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { usePlayedAxes } from "./usePlayedAxes";

const getAxes = (groups: ResolvedAxisGroup[]) =>
  renderHookWithI18n(() => usePlayedAxes(groups)).result.current;

describe("usePlayedAxes", () => {
  describe("given several groups", () => {
    it("takes the first axis of each, three at most, called by its group", () => {
      const [group] = SCENE_MULTI_AXIS.groups;

      expect(
        getAxes([...SCENE_MULTI_AXIS.groups, group]).map(
          ({ id, title, label }) => ({ id, title, label }),
        ),
      ).toEqual([
        { id: "transport", title: "Transport", label: "Transport" },
        { id: "greenery", title: "Zieleń", label: "Zieleń" },
        { id: "buildings", title: "Zabudowa", label: "Zabudowa" },
      ]);
    });
  });

  describe("given axes without a percent on both sides", () => {
    it("takes the next one of the group, or leaves the group out", () => {
      const [first, second, third] = SCENE_MULTI_AXIS.groups;
      const [axis] = first.axes;
      const bare = {
        ...axis,
        id: "bare",
        end: { ...axis.end, value: undefined },
      };

      expect(
        getAxes([
          { ...first, axes: [bare, axis] },
          { ...second, axes: [bare] },
          third,
        ]).map(({ id }) => id),
      ).toEqual(["transport", "buildings"]);
      expect(getAxes([{ axes: [bare, axis] }]).map(({ id }) => id)).toEqual([
        "transport",
      ]);
    });
  });

  describe("given one group", () => {
    it("takes its axes, called by their sides", () => {
      expect(
        getAxes(SCENE_ONE_GROUP.groups).map(({ title, label }) => ({
          title,
          label,
        })),
      ).toEqual([
        { title: undefined, label: "Autobus / Samochód" },
        { title: undefined, label: "Parki / Parkingi" },
        { title: undefined, label: "Kamienice / Wieżowce" },
      ]);
    });
  });
});
