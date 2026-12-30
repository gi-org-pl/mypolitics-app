import { describe, expect, it } from "vitest";

import type { CompassPlanePoint } from "@/types/results";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { useMoveGroups } from "./useMoveGroups";

const createAnswer = (questionId: string, x: number) => ({
  questionId,
  thesis: `Teza ${questionId}`,
  answer: "Za",
  move: { x, y: 0 },
});

const ANSWERS = [
  createAnswer("left", -0.2),
  createAnswer("right", 0.1),
  createAnswer("skipped", 0),
];

const getGroups = (end: CompassPlanePoint) =>
  renderHookWithI18n(() => useMoveGroups(ANSWERS, end)).result.current;

const getIds = (end: CompassPlanePoint) =>
  getGroups(end).map(({ title, items }) => [title, items.map(({ id }) => id)]);

describe("useMoveGroups()", () => {
  describe("given a result on one side", () => {
    it("tells the moves towards it from the moves away and from no move", () => {
      expect(getIds({ x: -0.5, y: 0.1 })).toEqual([
        ["W stronę wyniku", ["left"]],
        ["W przeciwną stronę", ["right"]],
        ["Bez wpływu", ["skipped"]],
      ]);
    });

    it("gives an answer the direction of its move, and none where it had none", () => {
      const [towards, , idle] = getGroups({ x: -0.5, y: 0.1 });

      expect(towards.items[0]).toMatchObject({
        thesis: "Teza left",
        answer: "Za",
        effect: "w lewo",
      });
      expect(idle.items[0].effect).toBeUndefined();
    });
  });

  describe("given a result at the centre", () => {
    it("has no way to it, so the moves are together", () => {
      expect(getIds({ x: -0.04, y: 0.02 })).toEqual([
        ["Przesunęły punkt", ["left", "right"]],
        ["Bez wpływu", ["skipped"]],
      ]);
    });
  });
});
