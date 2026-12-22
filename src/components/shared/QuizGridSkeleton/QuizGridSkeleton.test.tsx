import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizGridSkeleton } from "./QuizGridSkeleton";

const readShapes = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("[aria-hidden='true'] > span"));

describe("<QuizGridSkeleton />", () => {
  describe("given how many cards it stands for", () => {
    it("draws as many shapes, rows on a phone, hidden from assistive technology", () => {
      const { container } = render(<QuizGridSkeleton count={5} />);
      const shapes = readShapes(container);

      expect(shapes).toHaveLength(5);
      expect(shapes[0]).toHaveClass("h-20", "md:h-40");
    });
  });

  describe("given a list of tiles on a phone too", () => {
    it("draws every shape as a tile", () => {
      const { container } = render(
        <QuizGridSkeleton count={3} phoneLayout="tile" />,
      );

      for (const shape of readShapes(container)) {
        expect(shape).toHaveClass("h-40");
        expect(shape).not.toHaveClass("h-20");
      }
    });
  });
});
