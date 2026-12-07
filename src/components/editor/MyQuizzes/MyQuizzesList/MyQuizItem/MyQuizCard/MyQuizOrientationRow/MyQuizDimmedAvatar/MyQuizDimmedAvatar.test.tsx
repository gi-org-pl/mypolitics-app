import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MyQuizDimmedAvatar } from "./MyQuizDimmedAvatar";

describe("<MyQuizDimmedAvatar />", () => {
  describe("given an orientation", () => {
    it("draws its avatar at the card's size under a veil that lifts on a mouse's hover", () => {
      render(<MyQuizDimmedAvatar orientation={{ color: "#4EB96F" }} />);

      expect(screen.getByTestId("orientation-avatar")).toHaveClass("size-9");
      expect(screen.getByTestId("my-quiz-avatar-veil")).toHaveClass(
        "opacity-50",
        "pointer-fine:group-hover:opacity-0",
        "group-has-focus-visible:opacity-0",
      );
    });
  });
});
