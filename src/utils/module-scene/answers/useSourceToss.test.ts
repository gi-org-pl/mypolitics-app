import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TOSS_PACE_MS, TOSS_START_MS } from "@/constants/module-scene";
import {
  MOTION_DURATION_MS,
  POINT_FLIGHT_DURATION_MS,
} from "@/constants/motion";
import type { OrientationAnswer } from "@/types/module-scene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { useSourceToss } from "./useSourceToss";

const FIRST_LANDING_MS = TOSS_START_MS + POINT_FLIGHT_DURATION_MS;

const createAnswers = (points: number[]): OrientationAnswer[] =>
  points.map((given, place) => ({
    questionId: `q${place}`,
    thesis: `Teza ${place}`,
    answer: "Za",
    points: given,
    maximum: 5,
  }));

const list = document.createElement("section");
const target = document.createElement("i");

const playToss = (
  points: number[],
  listed = points.map((_, place) => place),
) => {
  list.innerHTML = listed
    .map((place) => `<span data-effect-of="q${place}"></span>`)
    .join("");

  return renderHook(
    ({ picked }) =>
      useSourceToss({
        picked,
        answers: createAnswers(points),
        listRef: { current: list },
        getTarget: () => target,
        color: "#2f9e44",
      }),
    { initialProps: { picked: "bike" } },
  ).result;
};

const pass = (ms: number) => act(() => vi.advanceTimersByTime(ms));

const getLanded = (points: number[], toss: ReturnType<typeof useSourceToss>) =>
  points.map((_, place) => toss.hasLanded(place));

describe("useSourceToss()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given answers that gave points", () => {
    it("throws them one after another, each from its place on the list", () => {
      const toss = playToss([1, 5]);

      expect(toss.current.tosses).toEqual([]);

      pass(TOSS_START_MS);
      expect(toss.current.tosses).toEqual([
        {
          id: 0,
          from: list.children[0],
          count: 1,
          targets: [{ to: target, color: "#2f9e44" }],
        },
      ]);

      pass(TOSS_PACE_MS);
      expect(toss.current.tosses[1]).toMatchObject({ id: 1, count: 3 });
    });

    it("puts the points of each in the picture when they land", () => {
      const points = [0, 1, 1];
      const toss = playToss(points);

      expect(getLanded(points, toss.current)).toEqual([false, false, false]);

      expect(toss.current.progress).toBe(0);

      pass(FIRST_LANDING_MS);
      expect(getLanded(points, toss.current)).toEqual([false, true, false]);
      expect(toss.current.progress).toBe(0.5);

      pass(TOSS_PACE_MS);
      expect(getLanded(points, toss.current)).toEqual([true, true, true]);
      expect(toss.current.progress).toBe(1);
    });

    it("is settled only once the last of them moved the picture", () => {
      const toss = playToss([1, 1]);

      pass(FIRST_LANDING_MS + TOSS_PACE_MS + MOTION_DURATION_MS - 1);
      expect(toss.current.isSettled).toBe(false);

      pass(1);
      expect(toss.current.isSettled).toBe(true);
    });
  });

  describe("given more answers than are thrown", () => {
    it("brings the rest with the last thrown one", () => {
      const points = [1, 1, 1, 1, 1, 1];
      const toss = playToss(points);

      pass(FIRST_LANDING_MS + 2 * TOSS_PACE_MS);
      expect(toss.current.hasLanded(5)).toBe(false);

      pass(TOSS_PACE_MS);
      expect(toss.current.hasLanded(5)).toBe(true);
      expect(toss.current.tosses).toHaveLength(4);
    });
  });

  describe("given answers that are not on the screen", () => {
    it("throws nothing, and their points still come", () => {
      const toss = playToss([1, 1], []);

      pass(FIRST_LANDING_MS);
      expect(toss.current.tosses).toEqual([]);
      expect(toss.current.hasLanded(0)).toBe(true);
      expect(toss.current.hasLanded(1)).toBe(false);
    });
  });

  describe("given no answers, or none that gave a point", () => {
    it.each([[[]], [[0, 0]]])(
      "fills the picture at once, after a moment: %j",
      (points) => {
        const toss = playToss(points);

        expect(toss.current.hasLanded(0)).toBe(false);

        pass(TOSS_START_MS);
        expect(toss.current.hasLanded(0)).toBe(true);

        pass(MOTION_DURATION_MS);
        expect(toss.current.isSettled).toBe(true);
      },
    );
  });

  describe("when something else is picked", () => {
    it("plays from the start again", () => {
      const { result, rerender } = renderHook(
        ({ picked }) =>
          useSourceToss({
            picked,
            answers: createAnswers([1]),
            listRef: { current: list },
            getTarget: () => target,
          }),
        { initialProps: { picked: "bike" } },
      );

      pass(FIRST_LANDING_MS + MOTION_DURATION_MS);
      expect(result.current.isSettled).toBe(true);

      rerender({ picked: "car" });
      expect(result.current).toMatchObject({ tosses: [], isSettled: false });
      expect(result.current.hasLanded(0)).toBe(false);

      pass(FIRST_LANDING_MS);
      expect(result.current.hasLanded(0)).toBe(true);
    });
  });

  describe("given nothing may move", () => {
    it("is all there and settled at once", () => {
      stubReducedMotion(true);

      const toss = playToss([1, 1]);

      expect(toss.current).toMatchObject({
        tosses: [],
        progress: 1,
        isSettled: true,
      });
      expect(toss.current.hasLanded(1)).toBe(true);
    });
  });
});
