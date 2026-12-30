import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardTileSkeleton } from "./QuizCardTileSkeleton";

describe("<QuizCardTileSkeleton />", () => {
  describe("given how much the tiles of the list hold", () => {
    it("draws as many lines of the name and as many facts, over the orientations", () => {
      const { container } = render(
        <QuizCardTileSkeleton index={0} titleLines={3} chipCount={2} />,
      );

      expect(container.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(3);
      expect(container.querySelectorAll(".h-10")).toHaveLength(2);
      expect(
        screen.getByTestId("skeleton-orientation-row"),
      ).toBeInTheDocument();
    });
  });
});
