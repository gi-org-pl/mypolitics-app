import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";
import type { QuizCatalogueOrientation } from "@/types/quiz-catalogue";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";

import {
  SAMPLE_CONFIDENCE,
  SAMPLE_CONFIDENCE_MAX,
  SAMPLE_CONFIDENCE_MIN,
} from "../HomeHero.constants";
import { useSampleCycle } from "./useSampleCycle";

const ORIENTATIONS: QuizCatalogueOrientation[] = [
  { name: "A", imageUrl: "/a.png" },
  { name: "B", imageUrl: "/b.png" },
  { name: "C", imageUrl: "/c.png" },
  { name: "D", imageUrl: "/d.png" },
];
const FIRST = ORIENTATIONS[1];

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

// The images fetched ahead, in order.
const stubImage = () => {
  const sources: string[] = [];

  vi.stubGlobal(
    "Image",
    class {
      set src(value: string) {
        sources.push(value);
      }
    },
  );

  return sources;
};

// A seeded random: the same numbers in the same order on every run.
const seeded = (seed: number) => {
  let state = seed;

  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2_147_483_648;

    return state / 2_147_483_648;
  };
};

const renderCycle = (
  random: () => number = seeded(7),
  { first = FIRST }: { first?: QuizCatalogueOrientation | null } = {},
) =>
  renderHook(
    ({ step }: { step: number }) =>
      useSampleCycle(ORIENTATIONS, first ?? undefined, step, random),
    { initialProps: { step: 0 } },
  );

describe("useSampleCycle()", () => {
  let fetched: string[];

  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
    fetched = stubImage();
  });

  afterEach(() => {
    act(() => setMotionPaused(false));
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("before the step moves", () => {
    it("draws the first example with the confidence of the design, in place", () => {
      const { result } = renderCycle();

      expect(result.current).toEqual([
        {
          id: 0,
          orientation: FIRST,
          confidence: SAMPLE_CONFIDENCE,
          motion: "none",
        },
      ]);
    });

    it("fetches the image of the next example ahead", () => {
      renderCycle();

      expect(fetched).toHaveLength(1);
      expect(fetched[0]).not.toBe(FIRST.imageUrl);
    });
  });

  describe("when the step moves on", () => {
    it("slides the next example in while the first one slides out", () => {
      const { result, rerender } = renderCycle();

      rerender({ step: 1 });

      const [leaving, entering] = result.current;

      expect(result.current).toHaveLength(2);
      expect(leaving).toMatchObject({ id: 0, orientation: FIRST });
      expect(leaving?.motion).toBe("leave");
      expect(entering?.id).toBe(1);
      expect(entering?.motion).toBe("enter");
      expect(entering?.orientation).not.toBe(FIRST);
    });

    it("comes in with the image fetched ahead", () => {
      const { result, rerender } = renderCycle();

      rerender({ step: 1 });

      expect(result.current[1]?.orientation.imageUrl).toBe(fetched[0]);
    });

    it("drops the leaving example once it has slid away", () => {
      const { result, rerender } = renderCycle();

      rerender({ step: 1 });
      act(() => vi.advanceTimersByTime(HOME_HERO_SAMPLE_SLIDE_MS - 1));
      expect(result.current).toHaveLength(2);

      act(() => vi.advanceTimersByTime(1));
      expect(result.current).toHaveLength(1);
      expect(result.current[0]?.id).toBe(1);
    });
  });

  describe("when the step moves on many times", () => {
    const play = (random: () => number, steps: number) => {
      const { result, rerender } = renderCycle(random);
      const shown = [result.current.at(-1)];

      for (let step = 1; step <= steps; step += 1) {
        rerender({ step: step % ORIENTATIONS.length });
        act(() => vi.advanceTimersByTime(HOME_HERO_SAMPLE_SLIDE_MS));
        shown.push(result.current.at(-1));
      }

      return shown;
    };

    it("never shows an identity twice in a row", () => {
      for (const seed of [1, 2, 3, 42]) {
        const names = play(seeded(seed), 60).map(
          (example) => example?.orientation.name,
        );

        for (let index = 1; index < names.length; index += 1) {
          expect(names[index]).not.toBe(names[index - 1]);
        }
      }
    });

    it("shows every identity of the quiz once in each round", () => {
      const names = play(seeded(5), 8)
        .slice(1)
        .map((example) => example?.orientation.name);

      expect(names.slice(0, 4).sort()).toEqual(["A", "B", "C", "D"]);
      expect(names.slice(4, 8).sort()).toEqual(["A", "B", "C", "D"]);
    });

    it("gives each a whole-number confidence within the range", () => {
      const confidences = play(Math.random, 50)
        .slice(1)
        .map((example) => example?.confidence ?? Number.NaN);

      for (const confidence of confidences) {
        expect(Number.isInteger(confidence)).toBe(true);
        expect(confidence).toBeGreaterThanOrEqual(SAMPLE_CONFIDENCE_MIN);
        expect(confidence).toBeLessThanOrEqual(SAMPLE_CONFIDENCE_MAX);
      }
    });

    it("draws the confidence at both ends of the range", () => {
      expect(play(() => 0, 1)[1]?.confidence).toBe(SAMPLE_CONFIDENCE_MIN);
      expect(play(() => 0.9999, 1)[1]?.confidence).toBe(SAMPLE_CONFIDENCE_MAX);
    });
  });

  describe("when the component draws again on the same step", () => {
    it("keeps the example", () => {
      const { result, rerender } = renderCycle();

      rerender({ step: 0 });

      expect(result.current).toHaveLength(1);
      expect(result.current[0]?.orientation).toBe(FIRST);
    });
  });

  describe("given reduced motion", () => {
    it("fetches nothing ahead", () => {
      stubReducedMotion(true);
      renderCycle();

      expect(fetched).toEqual([]);
    });
  });

  describe("after the stop-motion button", () => {
    it("fetches nothing ahead", () => {
      act(() => setMotionPaused(true));
      renderCycle();

      expect(fetched).toEqual([]);
    });
  });

  describe("when fewer identities may be shown", () => {
    // B is on the card; then only B and D fit it.
    const NARROWED = ORIENTATIONS.filter(({ name }) =>
      ["B", "D"].includes(name),
    );

    it("shows only those from then on, none following itself", () => {
      for (const seed of [1, 2, 3, 42]) {
        const random = seeded(seed);
        const { result, rerender } = renderHook(
          ({ step, orientations }) =>
            useSampleCycle(orientations, FIRST, step, random),
          { initialProps: { step: 0, orientations: ORIENTATIONS } },
        );
        const names: (string | undefined)[] = [];

        rerender({ step: 0, orientations: NARROWED });
        for (let step = 1; step <= 6; step += 1) {
          rerender({ step, orientations: NARROWED });
          act(() => vi.advanceTimersByTime(HOME_HERO_SAMPLE_SLIDE_MS));
          names.push(result.current.at(-1)?.orientation.name);
        }

        expect(names).toEqual(["D", "B", "D", "B", "D", "B"]);
      }
    });
  });

  describe("when the identities come after the first render", () => {
    it("draws the first example with them, still, and goes on from it", () => {
      const random = seeded(7);
      const { result, rerender } = renderHook(
        ({ step, orientations }) =>
          useSampleCycle(
            orientations,
            orientations.length > 0 ? FIRST : undefined,
            step,
            random,
          ),
        {
          initialProps: {
            step: 0,
            orientations: [] as QuizCatalogueOrientation[],
          },
        },
      );

      expect(result.current).toEqual([]);

      rerender({ step: 0, orientations: ORIENTATIONS });

      expect(result.current).toEqual([
        {
          id: 0,
          orientation: FIRST,
          confidence: SAMPLE_CONFIDENCE,
          motion: "none",
        },
      ]);
      expect(fetched).toHaveLength(1);
      expect(fetched[0]).not.toBe(FIRST.imageUrl);

      rerender({ step: 1, orientations: ORIENTATIONS });

      expect(result.current.map(({ motion }) => motion)).toEqual([
        "leave",
        "enter",
      ]);
      expect(result.current[1].orientation).not.toBe(FIRST);
    });
  });

  describe("given no first example", () => {
    it("draws nothing, whatever the step", () => {
      const { result, rerender } = renderCycle(seeded(7), { first: null });

      rerender({ step: 1 });

      expect(result.current).toEqual([]);
      expect(fetched).toEqual([]);
    });
  });
});
