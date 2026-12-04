import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ResultsSkeletonCard } from "./ResultsSkeletonCard";

describe("<ResultsSkeletonCard />", () => {
  describe("given a card of bars", () => {
    it("draws one bar per width, in order, and no map", () => {
      render(
        <ResultsSkeletonCard
          shape={{ id: "axes", kind: "bars", bars: ["w-full", "w-1/2"] }}
        />,
      );

      const bars = screen.getAllByTestId("results-skeleton-bar");

      expect(bars).toHaveLength(2);
      expect(bars[0]).toHaveClass("w-full", "h-8", "rounded-full");
      expect(bars[1]).toHaveClass("w-1/2");
      expect(
        screen.queryByTestId("results-skeleton-map"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a card of a map", () => {
    it("draws a square and no bars", () => {
      render(<ResultsSkeletonCard shape={{ id: "compass", kind: "map" }} />);

      expect(screen.getByTestId("results-skeleton-map")).toHaveClass(
        "aspect-square",
        "w-full",
      );
      expect(
        screen.queryByTestId("results-skeleton-bar"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given any card", () => {
    it("has the frame of a module card: the title bar over a line", () => {
      render(<ResultsSkeletonCard shape={{ id: "compass", kind: "map" }} />);

      const card = screen.getByTestId("results-skeleton-card");

      expect(card).toHaveClass(
        "w-full",
        "rounded-2xl",
        "p-4",
        "ring-1",
        "ring-gi-ash",
      );
      expect(card.firstElementChild).toHaveClass("h-8", "rounded-lg");
      expect(card.children[1].tagName).toBe("HR");
    });
  });
});
