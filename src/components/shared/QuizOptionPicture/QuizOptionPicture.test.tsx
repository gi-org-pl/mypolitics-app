import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { QuizOptionPicture } from "./QuizOptionPicture";

describe("<QuizOptionPicture />", () => {
  describe("given an icon of the set", () => {
    it("draws it as an orientation's icon, on a disc of its colour, for the eye only", () => {
      const { container } = render(
        <QuizOptionPicture
          icon={{ kind: "set", id: "fa-scroll", color: "#F89D37" }}
        />,
      );

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByTestId("orientation-avatar")).toBeInTheDocument();
      expect(container.querySelector("img")).toHaveAttribute(
        "src",
        toOrientationIconUrl("fa-scroll", "#F89D37"),
      );
    });
  });

  describe("given a clock", () => {
    it("draws the clock face", () => {
      const { container } = render(
        <QuizOptionPicture
          icon={{ kind: "clock", minutes: 20, color: "#0092B8" }}
        />,
      );

      expect(container.querySelector("svg")).toBeInTheDocument();
      expect(
        screen.queryByTestId("orientation-avatar"),
      ).not.toBeInTheDocument();
    });
  });
});
