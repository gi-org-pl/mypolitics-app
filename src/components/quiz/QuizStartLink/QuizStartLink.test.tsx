import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import { storeSurveyRecord } from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";
import { stubViewTransitions } from "@/utils/vitest/stubViewTransitions";

import { QuizStartLink } from "./QuizStartLink";
import type { QuizStartLinkProps } from "./QuizStartLink.types";

const renderLink = (props: Partial<QuizStartLinkProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizStartLink start={{ type: "survey", slug: "qt-2025" }} {...props} />
    </MemoryRouter>,
  );

const getLink = () => screen.getByRole("link", { name: "Rozwiąż quiz" });

describe("<QuizStartLink />", () => {
  describe("given a quiz that was begun and not finished", () => {
    afterEach(() => sessionStorage.clear());

    it("says to continue, shows the continue icon and still leads to the questionnaire", () => {
      stubReducedMotion(false);
      storeSurveyRecord("qt-2025", { answers: 5 });
      renderLink();

      const link = screen.getByRole("link", { name: "Kontynuuj quiz" });

      expect(link).toHaveAttribute("href", "/surveys/qt-2025");
      expect(
        link
          .querySelector("[data-start-bars] > span:last-child")
          ?.getAttribute("style"),
      ).toContain("forward");
      expect(
        link.querySelector("[data-start-bars] .bg-mp-green"),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("link", { name: "Rozwiąż quiz" }),
      ).not.toBeInTheDocument();
    });

    it("says to continue a quiz known only by the project the API gave it", () => {
      storeSurveyRecord("project-of-the-api", { answers: 5 });
      renderLink({
        start: {
          type: "survey",
          slug: "woda",
          projectId: "project-of-the-api",
        },
      });

      expect(
        screen.getByRole("link", { name: "Kontynuuj quiz" }),
      ).toHaveAttribute("href", "/surveys/woda");
    });

    it("stays the plain start for a quiz of the legacy app", () => {
      storeSurveyRecord("qt-2025", { answers: 5 });
      renderLink({
        start: { type: "legacy", url: "https://example.com/quiz" },
      });

      expect(getLink()).toBeInTheDocument();
    });
  });

  describe("given a quiz", () => {
    afterEach(() => vi.unstubAllGlobals());

    it("is a link to the questionnaire of the quiz, 56 px tall", () => {
      renderLink();

      expect(getLink()).toHaveAttribute("href", "/surveys/qt-2025");
      expect(getLink()).toHaveClass("h-14");
    });

    it("ends with the triangle of the start button, whose bars grow on teal", () => {
      stubReducedMotion(false);
      renderLink();

      expect(
        getLink().querySelector("[data-start-bars] .bg-mp-green"),
      ).toBeInTheDocument();
    });

    it("is watched by the sticky bar", () => {
      renderLink();

      expect(getLink()).toHaveAttribute("data-sticky-start-yield");
    });
  });

  describe("given the light appearance", () => {
    it("is white with the primary colour's text and a white focus outline, which shows on the dark band", () => {
      renderLink({ appearance: "light" });

      expect(getLink()).toHaveClass(
        "bg-white",
        "text-gi-primary",
        "h-14",
        "focus-visible:outline-white",
      );
    });
  });

  describe("given the bar's own link", () => {
    it("is 48 px across the bar and not watched", () => {
      renderLink({ appearance: "bar", isWatched: false });

      expect(getLink()).toHaveClass("h-12", "w-full");
      expect(getLink()).not.toHaveAttribute("data-sticky-start-yield");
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
      expect(getLink()).toHaveAttribute("data-sticky-start-yield");
    });
  });

  describe("when the questionnaire is opened", () => {
    let restore = () => undefined as void;

    afterEach(() => {
      restore();
      vi.unstubAllGlobals();
    });

    it.each([
      [false, 1],
      [true, 0],
    ])(
      "with reduced motion %s, follows it with %i view transitions",
      async (isReduced, count) => {
        stubReducedMotion(isReduced);
        const transitions = stubViewTransitions();

        restore = transitions.restore;
        renderInRoutes(
          <QuizStartLink start={{ type: "survey", slug: "qt-2025" }} />,
          ["/surveys/:quizSlug"],
        );
        fireEvent.click(getLink());

        expect(
          await screen.findByText("Arrived at /surveys/qt-2025"),
        ).toBeInTheDocument();
        expect(transitions.start).toHaveBeenCalledTimes(count);
      },
    );
  });

  describe("given the slim band over a result", () => {
    afterEach(() => sessionStorage.clear());

    it("is the short start in white, a disc on a phone, leading to the questionnaire", () => {
      renderLink({ appearance: "band", isWatched: false });

      const link = screen.getByRole("link", { name: "Rozpocznij" });

      expect(link).toHaveAttribute("href", "/surveys/qt-2025");
      expect(link).toHaveClass("bg-white", "size-12", "md:h-14", "md:w-auto");
      expect(screen.getByText("Rozpocznij")).toHaveClass("max-md:sr-only");
      expect(link).not.toHaveAttribute("data-sticky-start-yield");
    });

    it("says to continue a quiz the taker has begun", () => {
      storeSurveyRecord("qt-2025", { answers: 5 });
      renderLink({ appearance: "band" });

      expect(screen.getByRole("link", { name: "Kontynuuj" })).toHaveAttribute(
        "href",
        "/surveys/qt-2025",
      );
    });
  });
});
