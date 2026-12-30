import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getQuizBackgroundBase } from "@/utils/quiz-background/getQuizBackgroundBase";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizLandingLoading } from "./QuizLandingLoading";

describe("<QuizLandingLoading />", () => {
  describe("while the quiz loads", () => {
    it("tells assistive technology that the quiz is loading", () => {
      renderWithI18n(<QuizLandingLoading />);

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");
    });

    it("offers nothing to press", () => {
      renderWithI18n(<QuizLandingLoading />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz that a list has already shown", () => {
    it("has its name in the place of the bars, on its own colour", () => {
      renderWithI18n(
        <QuizLandingLoading
          name="Quiz Tożsamościowy"
          colors={["#43A047", "#1E88E5"]}
        />,
      );

      const name = screen.getByText("Quiz Tożsamościowy");

      expect(name.closest(`.${CSS.escape("bg-mp-dark-teal")}`)).toHaveStyle({
        backgroundColor: getQuizBackgroundBase(["#43A047", "#1E88E5"], "dark"),
      });
      expect(name.closest("[aria-hidden='true']")).not.toBeNull();
    });
  });

  describe("given a quiz not known yet", () => {
    it("keeps the colour of the style sheet", () => {
      const { container } = renderWithI18n(<QuizLandingLoading />);

      expect(container.querySelector("[style*='background-color']")).toBeNull();
    });
  });
});
