import { describe, expect, it } from "vitest";

import { SCENE_TRAITS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { getTraitViews } from "./getTraitViews";
import { useTraitThings } from "./useTraitThings";

describe("useTraitThings()", () => {
  describe("given the traits of a result", () => {
    it("says which it has, in the look and to a screen reader", () => {
      const { result } = renderHookWithI18n(() =>
        useTraitThings(getTraitViews(SCENE_TRAITS, null, "Cecha")),
      );

      expect(
        result.current.map(({ name, label, isMissing }) => ({
          name,
          label,
          isMissing,
        })),
      ).toEqual([
        {
          name: "Rowerem przez cały rok",
          label: "Rowerem przez cały rok, jest",
          isMissing: false,
        },
        {
          name: "Zawsze autem",
          label: "Zawsze autem, nie ma",
          isMissing: true,
        },
        {
          name: "Bywalec rynku",
          label: "Bywalec rynku, nie ma",
          isMissing: true,
        },
      ]);
    });
  });
});
