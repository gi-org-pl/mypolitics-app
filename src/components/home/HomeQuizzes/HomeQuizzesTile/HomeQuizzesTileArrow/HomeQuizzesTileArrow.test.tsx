import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HomeQuizzesTileArrow } from "./HomeQuizzesTileArrow";

describe("<HomeQuizzesTileArrow />", () => {
  describe("given the size of the grid tile", () => {
    it("is a 48 px decoration with a ring on hover", () => {
      const { container } = render(<HomeQuizzesTileArrow size="card" />);

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container.firstElementChild).toHaveClass(
        "size-12",
        "group-hover:ring-5",
      );
    });
  });

  describe("given the size of the phone row", () => {
    it("is 40 px", () => {
      const { container } = render(<HomeQuizzesTileArrow size="row" />);

      expect(container.firstElementChild).toHaveClass("size-10");
      expect(container.querySelector("[style]")).toHaveClass("size-4");
    });
  });
});
