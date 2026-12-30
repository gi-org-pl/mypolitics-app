import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QUIZ_GRID_CLASS_NAME } from "@/constants/quiz-card";

import { QuizGridSkeleton } from "./QuizGridSkeleton";

const readSlots = (container: HTMLElement) =>
  Array.from(container.firstElementChild?.children ?? []);

describe("<QuizGridSkeleton />", () => {
  describe("given how many cards it stands for", () => {
    it("draws as many places in the columns of the grid, hidden from assistive technology", () => {
      const { container } = render(<QuizGridSkeleton count={5} />);

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container.firstElementChild).toHaveClass(QUIZ_GRID_CLASS_NAME);
      expect(readSlots(container)).toHaveLength(5);
    });

    it("draws a row for a phone and a tile from the tablet up in each place", () => {
      const { container } = render(<QuizGridSkeleton count={2} />);

      for (const slot of readSlots(container)) {
        const [row, tile] = Array.from(slot.children);

        expect(slot.children).toHaveLength(2);
        expect(row).toHaveClass("md:hidden");
        expect(tile).toHaveClass("max-md:hidden");
      }
    });
  });

  describe("given a list of tiles on a phone too", () => {
    it("draws one tile in each place, at every width", () => {
      const { container } = render(
        <QuizGridSkeleton count={3} phoneLayout="tile" />,
      );

      expect(screen.getAllByTestId("quiz-card-skeleton")).toHaveLength(3);
      expect(container.querySelector(".max-md\\:hidden")).toBeNull();
    });
  });

  describe("given an item that closes the list", () => {
    it("draws its place after the cards", () => {
      const { container } = render(
        <QuizGridSkeleton count={2}>
          <span>closing item</span>
        </QuizGridSkeleton>,
      );
      const slots = readSlots(container);

      expect(slots).toHaveLength(3);
      expect(slots[2]).toHaveTextContent("closing item");
    });
  });
});
