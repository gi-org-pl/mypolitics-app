import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { QuizCardPlay } from "./QuizCardPlay";

describe("<QuizCardPlay />", () => {
  beforeEach(() => stubReducedMotion(false));
  afterEach(() => vi.unstubAllGlobals());

  describe("on a tile", () => {
    it("is a white disc that gets a ring while the card is pointed at, hidden from assistive technology", () => {
      const { container } = render(<QuizCardPlay layout="tile" />);
      const mark = container.firstElementChild;

      expect(mark).toHaveAttribute("aria-hidden", "true");
      expect(mark).toHaveClass("size-12", "bg-white", "group-hover:ring-5");
    });

    it("holds the bars of the start button in the axis colours", () => {
      const { container } = render(<QuizCardPlay layout="tile" />);

      expect(
        container.querySelector("[data-start-bars] .bg-mp-red"),
      ).toBeInTheDocument();
    });
  });

  describe("on a featured card", () => {
    it("is a disc of the tile's size in the brand's colour, with a ring while the card is pointed at", () => {
      const { container } = render(<QuizCardPlay layout="featured" />);

      expect(container.firstElementChild).toHaveClass(
        "size-12",
        "bg-gi-primary",
        "group-hover:ring-5",
      );
    });
  });

  describe("on a phone row", () => {
    it("is a smaller disc in the brand's colour, with no ring", () => {
      const { container } = render(<QuizCardPlay layout="row" />);
      const mark = container.firstElementChild;

      expect(mark).toHaveClass("size-10", "bg-gi-primary");
      expect(mark?.className).not.toContain("ring");
      expect(container.querySelector("[data-start-bars]")).toHaveClass(
        "h-3.5",
        "w-3",
      );
    });
  });
});
