import { describe, expect, it } from "vitest";

import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { SCENE_TRAITS } from "@/utils/module-scene/sceneModules.fixtures";
import {
  SCENE_SOURCE,
  UNANSWERED_SOURCE,
} from "@/utils/module-scene/sceneSource.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { getTraitViews } from "./getTraitViews";

const view = (source: ResultSource | null, module = SCENE_TRAITS) =>
  getTraitViews(module, source, "Cecha");

describe("getTraitViews()", () => {
  describe("given a result with its answers", () => {
    it("returns the traits it has first, then the closest ones", () => {
      expect(
        view(SCENE_SOURCE).map(({ orientation, isEarned }) => [
          orientation.name,
          isEarned,
        ]),
      ).toEqual([
        ["Rowerem przez cały rok", true],
        ["Bywalec rynku", false],
        ["Zawsze autem", false],
      ]);
    });

    it("gives each its questions, the ones short of points first", () => {
      const [, market] = view(SCENE_SOURCE);

      expect(market.parts.map(({ questionId }) => questionId)).toEqual([
        "district",
        "market",
        "friends",
      ]);
      expect(market.shares).toEqual([0.5, 1, 1]);
    });
  });

  describe("given a result without answers", () => {
    it("fills one part for all of them, by the score", () => {
      const views = view(UNANSWERED_SOURCE);

      expect(views.map(({ parts }) => parts)).toEqual([[], [], []]);
      expect(views.map(({ shares }) => shares)).toEqual([[1], [2.5 / 3], [0]]);
    });
  });

  describe("given an example that is nobody's result", () => {
    it("fills the traits it has and no other", () => {
      expect(view(null).map(({ shares }) => shares)).toEqual([[1], [0], [0]]);
    });
  });

  describe("given a trait without a name", () => {
    it("calls it by the given word", () => {
      const [{ orientation }] = view(null, {
        ...SCENE_TRAITS,
        traits: [createOrientation("nameless")],
      });

      expect(orientation.name).toBe("Cecha");
    });
  });
});
