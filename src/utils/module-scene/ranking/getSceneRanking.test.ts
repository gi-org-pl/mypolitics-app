import { describe, expect, it } from "vitest";

import {
  SCENE_CATEGORY_RANKING,
  SCENE_RANKING,
} from "@/utils/module-scene/sceneModules.fixtures";

import { getSceneRanking } from "./getSceneRanking";

const { entries } = SCENE_RANKING;
const unvalued = entries.map((entry) => ({ ...entry, value: undefined }));

describe("getSceneRanking()", () => {
  describe("given a ranking", () => {
    it("returns its results, also when only one has a value", () => {
      const [first, ...others] = unvalued;
      const few = [{ ...first, value: 40 }, ...others];

      expect(getSceneRanking(SCENE_RANKING)).toEqual({ entries });
      expect(getSceneRanking({ ...SCENE_RANKING, entries: few })).toEqual({
        entries: few,
      });
    });

    it.each([
      ["nobody", []],
      ["nobody with a value", unvalued],
    ])("has nothing to explain given %s", (_, none) => {
      expect(getSceneRanking({ ...SCENE_RANKING, entries: none })).toBeNull();
    });
  });

  describe("given a ranking by categories", () => {
    it("returns the first category in which a result has a value", () => {
      expect(
        getSceneRanking({
          ...SCENE_CATEGORY_RANKING,
          categories: [
            { id: "empty", name: "Bez wyników", entries: [] },
            { id: "linked", name: "Tylko nazwy", entries: unvalued },
            ...SCENE_CATEGORY_RANKING.categories,
          ],
        }),
      ).toEqual({
        entries: SCENE_CATEGORY_RANKING.categories[0].entries,
        category: { id: "transport", name: "Transport" },
      });
    });

    it("has nothing to explain without such a category", () => {
      expect(
        getSceneRanking({ ...SCENE_CATEGORY_RANKING, categories: [] }),
      ).toBeNull();
    });
  });
});
