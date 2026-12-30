import { describe, expect, it } from "vitest";

import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useWorthGroups } from "./useWorthGroups";

const answer = (questionId: string, points: number) => ({
  questionId,
  thesis: `Teza ${questionId}`,
  answer: "Za",
  points,
  maximum: 2.5,
});

describe("useWorthGroups()", () => {
  describe("given questions with points and without", () => {
    it("says what the first ones gave, and keeps the others quiet behind them", () => {
      expect(
        renderHookWithI18n(() =>
          useWorthGroups([answer("a", 2.5), answer("b", 0)]),
        ).result.current,
      ).toMatchObject([
        { title: "Z punktami", items: [{ id: "a", effect: "2,5 z 2,5 pkt" }] },
        {
          title: "Bez punktów",
          items: [{ id: "b", effect: undefined }],
          isQuiet: true,
        },
      ]);
    });
  });
});
