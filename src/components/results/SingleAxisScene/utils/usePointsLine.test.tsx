import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";

import { usePointsLine } from "./usePointsLine";

const orientation = createOrientation("green", "Zieleń");

const getLine = (
  answers: number[],
  own = 44,
  marker: number | false = 50,
  name = "Zieleń",
) =>
  renderHookWithI18n(() =>
    usePointsLine({
      orientation: { ...orientation, name, imageUrl: undefined },
      own,
      marker,
      answers,
    }),
  ).result.current;

describe("usePointsLine", () => {
  describe("given no answer yet", () => {
    it("says what the bar shows", () => {
      expect(getLine([])).toBe(
        "Pasek pokazuje, jaka część możliwych punktów jest Twoja.",
      );
    });
  });

  describe("given an answer that keeps the bar on its side of the line", () => {
    it("says what it gave of what it could", () => {
      expect(getLine([0], 80)).toBe(
        "Ta odpowiedź daje 2 z 2 możliwych punktów.",
      );
      expect(getLine([1], 80)).toBe(
        "Ta odpowiedź daje 1 z 2 możliwych punktów.",
      );
      expect(getLine([3], 20)).toBe(
        "Ta odpowiedź daje 0 z 2 możliwych punktów.",
      );
    });
  });

  describe("given an answer that takes the bar over the line", () => {
    it("says why the title changes, in both directions", () => {
      expect(getLine([0])).toBe(
        "Wynik przekracza linię, więc nazwa nabiera koloru.",
      );
      expect(getLine([3], 55)).toBe("Poniżej linii nazwa traci kolor.");
    });

    it("speaks of the points where there is no line or no title", () => {
      const points = "Ta odpowiedź daje 2 z 2 możliwych punktów.";

      expect(getLine([0], 44, false)).toBe(points);
      expect(getLine([0], 44, 50, "")).toBe(points);
    });
  });
});
