import { describe, expect, it } from "vitest";

import {
  RANKING_SOURCE,
  UNANSWERED_RANKING_SOURCE,
} from "@/utils/module-scene/rankingSource.fixtures";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useRankingWords } from "./useRankingWords";

const RESULT = {
  orientation: createOrientation("lew", "Lew"),
  name: "Lew",
  value: 71,
  place: 1,
  isTied: false,
};

const getWords = (source: ResultSource | null, category = "") =>
  renderHookWithI18n(() => useRankingWords(RESULT, category, source)).result
    .current;

describe("useRankingWords()", () => {
  describe("given the person's own result", () => {
    it("says the place and what the answers gave", () => {
      expect(getWords(RANKING_SOURCE)).toEqual({
        verdict: "1. miejsce: Lew",
        rule: "Twoje odpowiedzi dały 71% możliwych punktów.",
      });
    });
  });

  describe("given a ranking of one category", () => {
    it("says which questions count", () => {
      expect(getWords(null, "Transport").rule).toBe(
        "Odpowiedzi dały 71% możliwych punktów. Tu liczą się tylko pytania z kategorii „Transport”.",
      );
    });
  });

  describe("given a result without its answers", () => {
    it("says why there are none", () => {
      expect(getWords(UNANSWERED_RANKING_SOURCE).rule).toMatch(
        /Ten wynik nie ma zapisanych odpowiedzi\.$/,
      );
    });
  });
});
