import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { groupComparison, moduleTaker } from "../ResultsComparison.fixtures";
import type { ComparingState } from "../ResultsComparison.types";
import { openPair } from "../utils/pair/openPair";
import { ComparisonPair } from "./ComparisonPair";

const pairOf = (first: number, second: number) => {
  const { pair } = openPair(
    groupComparison,
    first,
    second,
    moduleTaker,
  ) as ComparingState;

  if (!pair) throw new Error("The pair did not open");

  return pair;
};

const renderPair = (first: number, second: number) => {
  const handlers = {
    onBack: vi.fn(),
    onViewChange: vi.fn(),
    onShowQuestions: vi.fn(),
    onQuestionFilterChange: vi.fn(),
  };

  renderWithI18n(<ComparisonPair pair={pairOf(first, second)} {...handlers} />);

  return handlers;
};

const getSummary = () =>
  within(screen.getByRole("region", { name: "Zgodność" }));

describe("<ComparisonPair />", () => {
  describe("given a pair of two friends", () => {
    it("names the two, nobody being Ty, with the split of their questions", () => {
      renderPair(1, 2);

      expect(getSummary().getByTestId("summary-names")).toHaveTextContent(
        "Znajomy A i Znajomy B",
      );
      expect(getSummary().queryByText("Ty")).not.toBeInTheDocument();
      expect(getSummary().getByText(/^Zgadzają się w \d+%$/)).toBeVisible();
    });

    it("offers no link, no new person and no renaming, only the way back", () => {
      const { onBack } = renderPair(1, 2);

      expect(
        screen.queryByRole("button", { name: "Zapisz jako link" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Dodaj osobę" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /Zmień nazwę/ }),
      ).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "Wróć do grupy" }));

      expect(onBack).toHaveBeenCalledOnce();
    });

    it("shows the views of the two, with no matrix", () => {
      renderPair(1, 2);

      expect(screen.getByRole("tab", { name: "Wyniki" })).toBeVisible();
      expect(screen.queryAllByTestId("pair-matrix-cell")).toHaveLength(0);
    });
  });

  describe("given a pair of the taker and a friend", () => {
    it("names the taker Ty", () => {
      renderPair(0, 2);

      expect(getSummary().getByTestId("summary-names")).toHaveTextContent(
        "Ty i Znajomy B",
      );
    });
  });

  describe("when another view is chosen", () => {
    it("passes the choice on", () => {
      const { onViewChange } = renderPair(1, 2);

      fireEvent.click(screen.getByRole("tab", { name: "Pytania" }));

      expect(onViewChange).toHaveBeenCalled();
    });
  });
});
