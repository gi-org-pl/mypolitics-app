import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { QuizLearnComparison } from "./QuizLearnComparison";
import { COMPARISON_TRACKS } from "./QuizLearnComparison.constants";

const PEOPLE = ["a", "b", "c"].map((id) =>
  createOrientation(id, id, { type: "identity" }),
);
const FRIEND = { ...PEOPLE[1], name: "Znajomy" };

const renderComparison = (isPlaying?: boolean) =>
  renderWithI18n(
    <QuizLearnComparison
      people={PEOPLE}
      friend={FRIEND}
      isPlaying={isPlaying}
    />,
  );

const getPositions = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("[data-position]")).map((marker) =>
    Number(marker.getAttribute("data-position")),
  );

describe("<QuizLearnComparison />", () => {
  beforeEach(() => {
    vi.useFakeTimers({
      toFake: [
        "setInterval",
        "clearInterval",
        "requestAnimationFrame",
        "performance",
      ],
    });
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("before it plays", () => {
    it("stands the people apart and hides the agreement", () => {
      const { container } = renderComparison(false);

      expect(getPositions(container)).toEqual([6, 94, 70, 90, 10, 34]);
      expect(container.querySelector("[data-shown]")).toHaveAttribute(
        "data-shown",
        "false",
      );
    });
  });

  describe("when it plays", () => {
    it("walks them together and counts the agreement up to its example value", () => {
      const { container } = renderComparison(true);

      act(() => vi.advanceTimersByTime(900 * 2));

      expect(getPositions(container)).toEqual([32, 68, 50, 68, 32, 50]);

      act(() => vi.advanceTimersByTime(900));
      act(() => vi.advanceTimersByTime(1300));

      expect(container.querySelector("[data-shown]")).toHaveAttribute(
        "data-shown",
        "true",
      );
      expect(screen.getByText(/Zgodność/)).toBeInTheDocument();
      expect(container).toHaveTextContent("78%");
    });
  });

  describe("on every step", () => {
    it("keeps the people in their order and at least 18% apart", () => {
      for (const track of COMPARISON_TRACKS) {
        for (const step of track) {
          const sorted = [...step].sort((first, second) => first - second);

          for (let index = 1; index < sorted.length; index += 1) {
            expect(sorted[index] - sorted[index - 1]).toBeGreaterThanOrEqual(
              18,
            );
          }
        }

        const order = (step: readonly number[]) =>
          [0, 1, 2].sort((first, second) => step[first] - step[second]).join();

        expect(new Set(track.map(order)).size).toBe(1);
      }
    });
  });

  describe("under reduced motion", () => {
    it("shows the last frame and the whole agreement at once", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );
      const { container } = renderComparison(false);

      expect(getPositions(container)).toEqual([32, 68, 50, 68, 32, 50]);
      expect(container).toHaveTextContent("78%");
    });
  });
});
