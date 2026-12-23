import { describe, expect, it } from "vitest";

import { SCENE_RANKING } from "@/utils/module-scene/sceneModules.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useRace } from "./useRace";

const getNames = (module: typeof SCENE_RANKING) =>
  renderHookWithI18n(() => useRace(module)).result.current.racers.map(
    ({ orientation }) => orientation.name,
  );

describe("useRace", () => {
  describe("given a ranking", () => {
    it("races its own results", () => {
      expect(getNames(SCENE_RANKING)).toContain("Rowerzyści");
    });
  });

  describe("given a ranking with nobody in it", () => {
    it("races sample ones", () => {
      expect(getNames({ ...SCENE_RANKING, entries: [] })).toEqual([
        "Wynik A",
        "Wynik B",
        "Wynik C",
      ]);
    });
  });
});
