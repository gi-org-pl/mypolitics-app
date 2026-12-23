import { describe, expect, it } from "vitest";

import {
  SCENE_CATEGORY_RANKING,
  SCENE_RANKING,
} from "@/utils/module-scene/sceneModules.fixtures";

import { getRaceEntries } from "./getRaceEntries";

const getNames = ({ racers }: ReturnType<typeof getRaceEntries>) =>
  racers.map(({ orientation }) => orientation.name);

describe("getRaceEntries", () => {
  describe("given a ranking", () => {
    it("is its first four results, the highest first", () => {
      expect(getNames(getRaceEntries(SCENE_RANKING))).toEqual([
        "Rowerzyści",
        "Piesi",
        "Pasażerowie",
        "Kierowcy",
      ]);
    });
  });

  describe("given a ranking by categories", () => {
    it("is the first category with more than one result, and its name", () => {
      const race = getRaceEntries({
        ...SCENE_CATEGORY_RANKING,
        categories: [
          { id: "alone", name: "Sam", entries: [] },
          ...SCENE_CATEGORY_RANKING.categories,
        ],
      });

      expect(race.category).toBe("Transport");
      expect(race.racers).toHaveLength(3);
    });
  });

  describe("given no categories", () => {
    it("has nobody", () => {
      expect(
        getRaceEntries({ ...SCENE_CATEGORY_RANKING, categories: [] }),
      ).toEqual({ racers: [] });
    });
  });
});
