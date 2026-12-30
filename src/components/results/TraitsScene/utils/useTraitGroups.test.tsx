import { describe, expect, it } from "vitest";

import { SCENE_TRAITS } from "@/utils/module-scene/sceneModules.fixtures";
import { SCENE_SOURCE } from "@/utils/module-scene/sceneSource.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { getTraitViews } from "./getTraitViews";
import { useTraitGroups } from "./useTraitGroups";

const [, { parts }] = getTraitViews(SCENE_TRAITS, SCENE_SOURCE, "Cecha");

describe("useTraitGroups()", () => {
  describe("given the questions of a trait", () => {
    it("puts the ones that keep it away first, each with the answer that gives all the points", () => {
      const [short, full] = renderHookWithI18n(() => useTraitGroups(parts))
        .result.current;

      expect(short).toMatchObject({
        title: "Bez kompletu punktów",
        items: [
          {
            id: "district",
            answer: "Częściowo za",
            effect: "0,5 z 1 pkt",
            note: "Komplet daje: Zdecydowanie za",
          },
        ],
      });
      expect(full.title).toBe("Z kompletem punktów");
      expect(
        full.items.map(({ id, effect, note }) => [id, effect, note]),
      ).toEqual([
        ["market", "1 z 1 pkt", undefined],
        ["friends", "1 z 1 pkt", undefined],
      ]);
    });
  });
});
