import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MyQuizDimmedAvatar } from "./MyQuizDimmedAvatar";

describe("<MyQuizDimmedAvatar />", () => {
  describe("given an orientation", () => {
    it("draws its avatar at the card's size under a veil that lifts on hover", () => {
      render(<MyQuizDimmedAvatar orientation={{ color: "#4EB96F" }} />);

      expect(screen.getByTestId("orientation-avatar")).toHaveClass("size-9");
      expect(screen.getByTestId("my-quiz-avatar-veil")).toHaveClass(
        "opacity-50",
        "group-hover:opacity-0",
      );
    });
  });
});
