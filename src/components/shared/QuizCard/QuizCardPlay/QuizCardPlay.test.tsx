import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardPlay } from "./QuizCardPlay";

describe("<QuizCardPlay />", () => {
  describe("on a tile", () => {
    it("is a white disc that gets a ring while the card is pointed at, hidden from assistive technology", () => {
      const { container } = render(<QuizCardPlay layout="tile" />);
      const mark = container.firstElementChild;

      expect(mark).toHaveAttribute("aria-hidden", "true");
      expect(mark).toHaveClass("size-12", "bg-white", "group-hover:ring-5");
      expect(mark?.querySelector("span")?.getAttribute("style")).toContain(
        "mask-image",
      );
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
    it("is a smaller disc in the brand's colour", () => {
      const { container } = render(<QuizCardPlay layout="row" />);

      expect(container.firstElementChild).toHaveClass(
        "size-10",
        "bg-gi-primary",
      );
    });
  });
});
