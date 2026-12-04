import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ResultsSkeletonColumn } from "./ResultsSkeletonColumn";

describe("<ResultsSkeletonColumn />", () => {
  describe("given two cards", () => {
    it("draws them one under the other, in order", () => {
      render(
        <ResultsSkeletonColumn
          cards={[
            { id: "compass", kind: "map" },
            { id: "list", kind: "bars", bars: ["w-full"] },
          ]}
        />,
      );

      const column = screen.getByTestId("results-skeleton-column");
      const cards = within(column).getAllByTestId("results-skeleton-card");

      expect(column).toHaveClass("flex", "flex-col", "gap-4");
      expect(cards).toHaveLength(2);
      expect(
        within(cards[0]).getByTestId("results-skeleton-map"),
      ).toBeInTheDocument();
      expect(
        within(cards[1]).getByTestId("results-skeleton-bar"),
      ).toBeInTheDocument();
    });
  });
});
