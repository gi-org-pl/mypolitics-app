import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useTraitLine } from "./useTraitLine";

const getLine = (points: number[], isAnswered = true) =>
  renderHookWithI18n(() => useTraitLine(points, isAnswered)).result.current;

describe("useTraitLine", () => {
  describe("given no answer yet", () => {
    it("says the rule", () => {
      expect(getLine([0, 2, 2], false)).toBe(
        "Cecha wymaga kompletu punktów w każdym swoim pytaniu.",
      );
    });
  });

  describe("given answers", () => {
    it("says that the trait is won, or what it misses", () => {
      expect(getLine([2, 2, 2])).toBe("Komplet punktów - cecha zdobyta.");
      expect(getLine([1, 2, 2])).toBe(
        "Brakuje kompletu w 1 pytaniu, więc cechy nie ma.",
      );
      expect(getLine([1, 0, 2])).toBe(
        "Brakuje kompletu w 2 pytaniach, więc cechy nie ma.",
      );
    });
  });
});
