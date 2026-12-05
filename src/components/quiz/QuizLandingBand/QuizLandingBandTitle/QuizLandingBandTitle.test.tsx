import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizLandingBandTitle } from "./QuizLandingBandTitle";

describe("<QuizLandingBandTitle />", () => {
  describe("given a quiz without a logo", () => {
    it("names the quiz in the heading of the page", () => {
      render(<QuizLandingBandTitle name="Quiz Tożsamościowy" />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toHaveTextContent("Quiz Tożsamościowy");
    });
  });

  describe("given a quiz with a logo", () => {
    it("shows the logo in white, with the name as the heading's name", () => {
      render(<QuizLandingBandTitle name="Wyborczy 2023" logoUrl="/logo.svg" />);

      const heading = screen.getByRole("heading", {
        level: 1,
        name: "Wyborczy 2023",
      });

      expect(heading.querySelector("img")).toHaveAttribute("src", "/logo.svg");
      expect(heading.querySelector("img")).toHaveClass("invert");
    });
  });
});
