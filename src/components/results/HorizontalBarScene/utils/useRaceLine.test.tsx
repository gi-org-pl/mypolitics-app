import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useRaceLine } from "./useRaceLine";

const RACE = {
  own: [71, 64, 52, 38],
  names: ["Lew", "Orzeł", "Sowa", "Lis"],
};

const getLine = (answers: number[], race = {}) =>
  renderHookWithI18n(() => useRaceLine({ ...RACE, answers, ...race })).result
    .current;

describe("useRaceLine", () => {
  describe("given no answer yet", () => {
    it("says the rule of a ranking, or of a category", () => {
      expect(getLine([])).toBe(
        "Jedna odpowiedź może dać punkty kilku wynikom.",
      );
      expect(getLine([], { category: "Transport" })).toBe(
        "Tu liczą się tylko pytania z kategorii „Transport”.",
      );
    });
  });

  describe("given an answer that changes the leader", () => {
    it("says who takes the lead", () => {
      expect(getLine([0])).toBe("„Orzeł” wychodzi na prowadzenie.");
    });
  });

  describe("given an answer that leaves the leader", () => {
    it("says who got its points", () => {
      expect(getLine([3])).toBe("Punkty dla: „Lew” i „Lis”.");
    });

    it("says that nobody did, where there is nobody else", () => {
      expect(getLine([3], { own: [60], names: ["Lew"] })).toBe(
        "Tym razem nikt nie dostaje punktów.",
      );
    });
  });
});
