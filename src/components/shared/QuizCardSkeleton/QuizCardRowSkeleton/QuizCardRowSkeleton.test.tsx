import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizCardRowSkeleton } from "./QuizCardRowSkeleton";

describe("<QuizCardRowSkeleton />", () => {
  describe("given how long the names of the list are", () => {
    it("draws the thumbnail, the lines of the name and one line of facts, without chips", () => {
      const { container } = render(
        <QuizCardRowSkeleton index={0} titleLines={2} chipCount={3} />,
      );

      expect(container.querySelector(".size-16")).not.toBeNull();
      expect(container.querySelectorAll(".h-\\[1lh\\]")).toHaveLength(3);
      expect(container.querySelector(".h-10")).toBeNull();
    });
  });
});
