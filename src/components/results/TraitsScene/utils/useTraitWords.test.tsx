import { describe, expect, it } from "vitest";

import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { SCENE_TRAITS } from "@/utils/module-scene/sceneModules.fixtures";
import {
  OTHER_SOURCE,
  SCENE_SOURCE,
  UNANSWERED_SOURCE,
} from "@/utils/module-scene/sceneSource.fixtures";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { getTraitViews } from "./getTraitViews";
import { useTraitWords } from "./useTraitWords";

const RULE = "Cecha wymaga kompletu punktów w każdym pytaniu.";
const [EARNED, MISSED] = [0, 1];

const read = (source: ResultSource | null, place: number) =>
  renderHookWithI18n(() =>
    useTraitWords(getTraitViews(SCENE_TRAITS, source, "Cecha")[place], source),
  ).result.current;

describe("useTraitWords()", () => {
  describe("given the person's own result", () => {
    it("speaks to them, with how far they meet the rule", () => {
      expect(read(SCENE_SOURCE, EARNED)).toEqual({
        verdict: "Masz tę cechę",
        rule: `${RULE} Masz go w 2 z 2 pytaniach.`,
        ringLabel: "Rowerem przez cały rok: komplet punktów w 2 z 2 pytań",
      });
      expect(read(SCENE_SOURCE, MISSED)).toMatchObject({
        verdict: "Nie masz tej cechy",
        rule: `${RULE} Masz go w 2 z 3 pytaniach.`,
      });
    });
  });

  describe("given somebody else's result", () => {
    it("speaks of the result, not to the reader", () => {
      expect(read(OTHER_SOURCE, EARNED)).toMatchObject({
        verdict: "Ten wynik ma tę cechę",
        rule: `${RULE} Komplet jest w 2 z 2 pytań.`,
      });
      expect(read(OTHER_SOURCE, MISSED).verdict).toBe(
        "Ten wynik nie ma tej cechy",
      );
    });
  });

  describe("given a result without answers", () => {
    it("says that they are missing, and counts nothing", () => {
      expect(read(UNANSWERED_SOURCE, EARNED)).toEqual({
        verdict: "Ten wynik ma tę cechę",
        rule: `${RULE} Ten wynik nie ma zapisanych odpowiedzi.`,
        ringLabel: "Rowerem przez cały rok",
      });
    });
  });

  describe("given an example that is nobody's result", () => {
    it("says the rule alone", () => {
      expect(read(null, EARNED).rule).toBe(RULE);
    });
  });
});
