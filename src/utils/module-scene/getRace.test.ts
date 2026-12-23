import { describe, expect, it } from "vitest";

import {
  SCENE_CATEGORY_RANKING,
  SCENE_RANKING,
} from "@/utils/module-scene/sceneModules.fixtures";

import { getRace } from "./getRace";

const { entries } = SCENE_RANKING;

// The ranking in which only some have a percent of their own.
const keepValues = (...names: string[]) =>
  entries.map((entry) =>
    names.includes(entry.orientation.name ?? "")
      ? entry
      : { ...entry, value: undefined },
  );

const getNames = (race: ReturnType<typeof getRace>) =>
  race?.racers.map(({ orientation }) => orientation.name);

describe("getRace", () => {
  describe("given a ranking", () => {
    it("is its first four results, the highest first", () => {
      expect(getNames(getRace(SCENE_RANKING))).toEqual([
        "Rowerzyści",
        "Piesi",
        "Pasażerowie",
        "Kierowcy",
      ]);
    });
  });

  describe("given results without a value among others", () => {
    it("leaves them out", () => {
      expect(
        getNames(
          getRace({
            ...SCENE_RANKING,
            entries: keepValues("Turyści", "Piesi"),
          }),
        ),
      ).toEqual(["Piesi", "Turyści"]);
    });
  });

  describe("given fewer than two results with a value", () => {
    it.each([
      ["nobody", []],
      ["one", entries.slice(0, 1)],
      ["nobody with a value", keepValues()],
      ["one with a value among others", keepValues("Piesi")],
    ])("is no race: %s", (_, few) => {
      expect(getRace({ ...SCENE_RANKING, entries: few })).toBeNull();
    });
  });

  describe("given a ranking by categories", () => {
    it("is the first category in which two results have a value, and its name", () => {
      const race = getRace({
        ...SCENE_CATEGORY_RANKING,
        categories: [
          { id: "empty", name: "Bez wyników", entries: [] },
          { id: "linked", name: "Tylko nazwy", entries: keepValues("Piesi") },
          ...SCENE_CATEGORY_RANKING.categories,
        ],
      });

      expect(race?.category).toBe("Transport");
      expect(race?.racers).toHaveLength(3);
    });

    it("is no race without such a category", () => {
      expect(getRace({ ...SCENE_CATEGORY_RANKING, categories: [] })).toBeNull();
    });
  });
});
