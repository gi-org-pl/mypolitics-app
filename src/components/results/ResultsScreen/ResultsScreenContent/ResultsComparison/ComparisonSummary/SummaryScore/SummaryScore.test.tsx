import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ComparisonMode } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SummaryScore } from "./SummaryScore";

const counts = { answered: 42, total: 102 };

describe("<SummaryScore />", () => {
  describe("given people", () => {
    it("says the score to all of them, as one sentence", () => {
      renderWithI18n(
        <SummaryScore
          mode={ComparisonMode.Friend}
          score={68}
          counts={counts}
        />,
      );

      expect(screen.getByText("Zgadzacie się w 68%")).toBeVisible();
      expect(screen.queryByText(/Odpowiedzi na/)).not.toBeInTheDocument();
    });
  });

  describe("given an orientation", () => {
    it("says the score to the taker, and how many questions it answers", () => {
      renderWithI18n(
        <SummaryScore
          mode={ComparisonMode.Orientation}
          score={60}
          counts={counts}
        />,
      );

      expect(screen.getByText("Dopasowanie 60%")).toBeVisible();
      expect(screen.getByText("Odpowiedzi na 42 z 102 pytań")).toBeVisible();
    });
  });

  describe("given an orientation of a quiz with one question", () => {
    it("counts the questions in the singular", () => {
      renderWithI18n(
        <SummaryScore
          mode={ComparisonMode.Orientation}
          score={100}
          counts={{ answered: 1, total: 1 }}
        />,
      );

      expect(screen.getByText("Odpowiedzi na 1 z 1 pytania")).toBeVisible();
    });
  });

  describe("given no score", () => {
    it("says that nothing can be compared", () => {
      renderWithI18n(
        <SummaryScore mode={ComparisonMode.Friend} counts={counts} />,
      );

      expect(screen.getByText("Nie ma pytań do porównania")).toBeVisible();
    });
  });

  describe("given a score of 0", () => {
    it("says it", () => {
      renderWithI18n(
        <SummaryScore mode={ComparisonMode.Friend} score={0} counts={counts} />,
      );

      expect(screen.getByText("Zgadzacie się w 0%")).toBeVisible();
    });
  });

  describe("given people the viewer is not one of", () => {
    it("speaks of them", () => {
      renderWithI18n(
        <SummaryScore
          mode={ComparisonMode.Friend}
          score={62}
          counts={{ answered: 5, total: 5 }}
          isViewerIn={false}
        />,
      );

      expect(screen.getByText("Zgadzają się w 62%")).toBeVisible();
    });
  });
});
