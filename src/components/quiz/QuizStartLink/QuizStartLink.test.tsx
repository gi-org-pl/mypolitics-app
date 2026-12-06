import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizStartLink } from "./QuizStartLink";
import type { QuizStartLinkProps } from "./QuizStartLink.types";

const renderLink = (props: Partial<QuizStartLinkProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizStartLink
        start={{ type: "survey", slug: "mypolitics" }}
        {...props}
      />
    </MemoryRouter>,
  );

const getLink = () => screen.getByRole("link", { name: "Rozwiąż quiz" });

describe("<QuizStartLink />", () => {
  describe("given a quiz", () => {
    it("is a link to the questionnaire of the quiz, 56 px tall", () => {
      renderLink();

      expect(getLink()).toHaveAttribute("href", "/surveys/mypolitics");
      expect(getLink()).toHaveClass("h-14");
    });

    it("is watched by the sticky bar", () => {
      renderLink();

      expect(getLink()).toHaveAttribute("data-quiz-start");
    });
  });

  describe("given the light appearance", () => {
    it("is white with the primary colour's text", () => {
      renderLink({ appearance: "light" });

      expect(getLink()).toHaveClass("bg-white", "text-gi-primary");
    });
  });

  describe("given the bar's own link", () => {
    it("is 48 px across the bar and not watched", () => {
      renderLink({ appearance: "bar", isWatched: false });

      expect(getLink()).toHaveClass("h-12", "w-full");
      expect(getLink()).not.toHaveAttribute("data-quiz-start");
    });
  });

  describe("given a quiz taken in the legacy app", () => {
    it("is a link to its page there", () => {
      renderLink({
        start: {
          type: "legacy",
          url: "https://mypolitics.pl/quizzes/wyborczy2023",
        },
      });

      expect(getLink()).toHaveAttribute(
        "href",
        "https://mypolitics.pl/quizzes/wyborczy2023",
      );
      expect(getLink()).toHaveAttribute("data-quiz-start");
    });
  });
});
