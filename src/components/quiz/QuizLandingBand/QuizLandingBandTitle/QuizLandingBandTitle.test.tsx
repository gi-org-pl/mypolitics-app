import { msg } from "@lingui/core/macro";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizLandingBandTitle } from "./QuizLandingBandTitle";

const LOGO = { url: "/logo.svg", name: msg`Wyborczy 2023` };

describe("<QuizLandingBandTitle />", () => {
  describe("given a quiz without a logo", () => {
    it("names the quiz in the heading of the page", () => {
      renderWithI18n(<QuizLandingBandTitle name="Quiz Tożsamościowy" />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toHaveTextContent("Quiz Tożsamościowy");
    });
  });

  describe("given a quiz without a logo and without a name", () => {
    it("names the heading by a generic name, never leaving it empty", () => {
      renderWithI18n(<QuizLandingBandTitle name=" " />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz myPolitics" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz with a logo", () => {
    it("shows the logo in white, with the name as the heading's name", () => {
      renderWithI18n(
        <QuizLandingBandTitle name="Test Wyborczy 2023" logo={LOGO} />,
      );

      const heading = screen.getByRole("heading", {
        level: 1,
        name: "Test Wyborczy 2023",
      });

      expect(heading.querySelector("img")).toHaveAttribute("src", "/logo.svg");
      expect(heading.querySelector("img")).toHaveClass("invert");
    });

    it("names the heading by the logo's own name when the quiz has none", () => {
      renderWithI18n(<QuizLandingBandTitle name=" " logo={LOGO} />);

      expect(
        screen.getByRole("heading", { level: 1, name: "Wyborczy 2023" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the slim size of a band over another page", () => {
    it("names the quiz in a line of text, leaving the page's heading to the page", () => {
      renderWithI18n(
        <QuizLandingBandTitle name="Quiz Tożsamościowy" size="slim" />,
      );

      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
      expect(screen.getByText("Quiz Tożsamościowy").tagName).toBe("P");
    });

    it("shows the logo in white at the slim height, named by the quiz", () => {
      renderWithI18n(
        <QuizLandingBandTitle
          name="Test Wyborczy 2023"
          logo={LOGO}
          size="slim"
        />,
      );

      const logo = screen.getByRole("img", { name: "Test Wyborczy 2023" });

      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
      expect(logo).toHaveClass("invert", "h-8");
    });
  });
});
