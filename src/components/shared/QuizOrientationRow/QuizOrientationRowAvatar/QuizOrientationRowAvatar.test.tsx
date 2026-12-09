import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizOrientationRowAvatar } from "./QuizOrientationRowAvatar";

describe("<QuizOrientationRowAvatar />", () => {
  describe("given an orientation", () => {
    it("draws its avatar at the given size under a half veil that lifts on a mouse's hover, on focus and while lit, not under a finger", () => {
      render(
        <QuizOrientationRowAvatar
          orientation={{
            name: "Wolnościowiec",
            color: "#1E88E5",
            imageUrl: "/a.svg",
          }}
          size="card"
        />,
      );

      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-9",
        "md:size-11",
      );
      expect(screen.getByTestId("quiz-orientation-veil")).toHaveClass(
        "opacity-50",
        "pointer-fine:group-hover:opacity-0",
        "group-has-focus-visible:opacity-0",
        "group-data-[lit=true]/row:opacity-0",
      );
      expect(screen.getByTestId("quiz-orientation-veil").className).not.toMatch(
        /(^|\s)(group-active|group-hover):/,
      );
    });
  });

  describe("given the band size", () => {
    it("draws its avatar at the band size", () => {
      render(
        <QuizOrientationRowAvatar
          orientation={{ name: "Wolnościowiec", imageUrl: "/a.svg" }}
          size="band"
        />,
      );

      expect(screen.getByTestId("orientation-avatar")).toHaveClass(
        "size-10",
        "md:size-13",
      );
    });
  });
});
