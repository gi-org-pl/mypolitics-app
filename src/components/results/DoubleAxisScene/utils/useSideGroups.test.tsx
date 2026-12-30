import { describe, expect, it } from "vitest";

import type { OrientationAnswer, PoleSide } from "@/types/module-scene";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useSideGroups } from "./useSideGroups";

const answer = (questionId: string, points: number): OrientationAnswer => ({
  questionId,
  thesis: `Teza ${questionId}`,
  answer: "Za",
  points,
  maximum: 2,
});

const NAMES = { start: "Lewa", end: "Prawa" };

const group = (
  picked: PoleSide,
  start: OrientationAnswer[],
  end: OrientationAnswer[],
) =>
  renderHookWithI18n(() =>
    useSideGroups({ start, end }, NAMES, picked),
  ).result.current.map(({ title, items, isQuiet }) => ({
    title,
    items: items.map(({ id, effect }) => [id, effect]),
    isQuiet: Boolean(isQuiet),
  }));

describe("useSideGroups()", () => {
  describe("given questions that give points to one side or the other", () => {
    it("lists the picked side first, and once each the ones that gave nothing", () => {
      expect(
        group(
          "end",
          [answer("a", 1.5), answer("b", 0), answer("c", 0)],
          [answer("b", 2), answer("c", 0)],
        ),
      ).toEqual([
        { title: "Punkty dla: Prawa", items: [["b", "2 pkt"]], isQuiet: false },
        {
          title: "Punkty dla: Lewa",
          items: [["a", "1,5 pkt"]],
          isQuiet: false,
        },
        { title: "Bez punktów", items: [["c", undefined]], isQuiet: true },
      ]);
    });
  });

  describe("given an answer that gave points to both sides", () => {
    it("is under both", () => {
      expect(
        group("start", [answer("a", 1)], [answer("a", 2)]).map(
          ({ items }) => items,
        ),
      ).toEqual([[["a", "1 pkt"]], [["a", "2 pkt"]], []]);
    });
  });
});
