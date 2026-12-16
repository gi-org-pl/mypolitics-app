import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DifferenceFilter } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  friendComparison,
  groupComparison,
  identityOrientationComparison,
  identityTaker,
  largeGroupComparison,
  linkedComparison,
  moduleTaker,
  orientationComparison,
} from "../../ResultsComparison.fixtures";
import type { ComparisonViewProps } from "../../ResultsComparison.types";
import { ComparisonOverview } from "./ComparisonOverview";

const renderOverview = (props: Partial<ComparisonViewProps> = {}) =>
  renderWithI18n(
    <ComparisonOverview
      {...moduleTaker}
      comparison={friendComparison}
      {...props}
    />,
  );

const getRegionNames = () =>
  screen.getAllByRole("region").map((region) => region.ariaLabel);

const getClosestNames = () =>
  within(screen.getByRole("region", { name: "Najbliższy wynik" }))
    .getAllByRole("img")
    .map((avatar) => avatar.getAttribute("aria-label"))
    .filter(Boolean);

describe("<ComparisonOverview />", () => {
  describe("given a friend", () => {
    it("draws the closest results, then the cards of where the two agree and differ, and no matrix", () => {
      renderOverview();

      expect(getRegionNames()).toEqual([
        "Najbliższy wynik",
        "Tu się zgadzacie",
        "Tu się różnicie",
      ]);
    });

    it("names the result each of the two is closest to", () => {
      renderOverview();

      expect(getClosestNames()).toEqual(["Ty", "Znajomy"]);
    });
  });

  describe("given a group", () => {
    it("draws the matrix of pairs between the closest results and the cards", () => {
      renderOverview({ comparison: groupComparison });

      expect(getRegionNames()).toEqual([
        "Najbliższy wynik",
        "Matryca zgodności",
        "Tu się wszyscy zgadzacie",
        "Tu najbardziej się różnicie",
      ]);
      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(3);
    });

    it("names everyone of a group of six among the closest results", () => {
      renderOverview({ comparison: largeGroupComparison });

      expect(getClosestNames()).toHaveLength(6);
      expect(screen.getAllByTestId("pair-matrix-cell")).toHaveLength(15);
    });
  });

  describe("given a group and a handler of its pairs", () => {
    it("makes every cell of the matrix the control that opens its pair", () => {
      const onPairOpen = vi.fn();

      renderOverview({ comparison: groupComparison, onPairOpen });

      const cells = within(
        screen.getByRole("region", { name: "Matryca zgodności" }),
      ).getAllByRole("button");

      expect(cells).toHaveLength(3);

      fireEvent.click(cells[2]);

      expect(onPairOpen).toHaveBeenCalledWith(1, 2);
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    it("names the result of the page as its person, not as Ty", () => {
      renderOverview({ comparison: linkedComparison });

      const matrix = screen.getByRole("region", { name: "Matryca zgodności" });

      expect(matrix).toHaveTextContent("Znajomy A");
      expect(matrix).not.toHaveTextContent("Ty");
      expect(getClosestNames()).not.toContain("Ty");
    });
  });

  describe("given an orientation placed by its answers", () => {
    it("names the result its answers reach beside the taker's", () => {
      renderWithI18n(
        <ComparisonOverview
          {...identityTaker}
          comparison={identityOrientationComparison}
        />,
      );

      expect(getClosestNames()).toHaveLength(2);
    });
  });

  describe("given an orientation that answered too little of the quiz", () => {
    it("draws no closest results: the taker alone has nothing beside it", () => {
      renderOverview({ comparison: orientationComparison });

      expect(
        screen.queryByRole("region", { name: "Najbliższy wynik" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a quiz with no header", () => {
    it("draws no closest results", () => {
      renderOverview({
        resolved: { ...moduleTaker.resolved, header: undefined },
      });

      expect(
        screen.queryByRole("region", { name: "Najbliższy wynik" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("when the footer of a card is pressed", () => {
    it("opens the questions of its side", () => {
      const onShowQuestions = vi.fn();

      renderOverview({ onShowQuestions });
      fireEvent.click(screen.getByRole("button", { name: /Wszystkie zgodne/ }));

      expect(onShowQuestions).toHaveBeenCalledExactlyOnceWith(
        DifferenceFilter.Agreement,
      );
    });
  });
});
