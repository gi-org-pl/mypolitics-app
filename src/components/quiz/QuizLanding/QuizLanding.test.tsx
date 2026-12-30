import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { SurveyLoadStatus } from "@/types/survey";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizLanding } from "./QuizLanding";
import type { QuizLandingProps } from "./QuizLanding.types";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const PageTransition = createPageTransitionWrapper("/", "/quizzes/mypolitics");

const toLanding = (load: QuizLandingProps["load"]) => (
  <I18nProvider i18n={i18n}>
    <MemoryRouter>
      <PageTransition>
        <QuizLanding
          load={load}
          slug="mypolitics"
          start={{ slug: "mypolitics" }}
          onRetry={vi.fn()}
        />
      </PageTransition>
    </MemoryRouter>
  </I18nProvider>
);

const renderLanding = (load: QuizLandingProps["load"], slug = "mypolitics") =>
  renderWithI18n(
    <MemoryRouter>
      <QuizLanding load={load} slug={slug} start={{ slug }} onRetry={vi.fn()} />
    </MemoryRouter>,
  );

const READY: QuizLandingProps["load"] = {
  status: SurveyLoadStatus.Ready,
  survey: createSurvey({ name: "Quiz Tożsamościowy" }),
};

const toKnownQuiz = (slug: string): QuizListEntry => ({
  ...createCatalogueQuiz({ slug, name: "Quiz z karty" }),
  surveyId: "survey",
  hasDetails: true,
});

// The frame of the top of the page: the element named for the transition.
const getTopFrame = (container: HTMLElement) =>
  container.querySelector<HTMLElement>("[style*='view-transition-name']");

describe("<QuizLanding />", () => {
  describe("given a quiz that is loading", () => {
    it("shows the loading state only", () => {
      renderLanding({ status: SurveyLoadStatus.Loading });

      expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie quizu");
      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz that is loading and that a list has already shown", () => {
    afterEach(() => {
      vi.mocked(quizCatalogueStore.peek).mockReset();
    });

    it("has the quiz's name on its own colour", () => {
      vi.mocked(quizCatalogueStore.peek).mockReturnValue([
        toKnownQuiz("mypolitics"),
      ]);
      const { container } = renderLanding({ status: SurveyLoadStatus.Loading });

      expect(screen.getByText("Quiz z karty")).toBeInTheDocument();
      expect(
        container.querySelector("[style*='background-color']"),
      ).not.toBeNull();
    });

    it("writes no name for a quiz whose page has a logo", () => {
      vi.mocked(quizCatalogueStore.peek).mockReturnValue([
        toKnownQuiz("wyborczy-2023"),
      ]);
      renderLanding({ status: SurveyLoadStatus.Loading }, "wyborczy-2023");

      expect(screen.queryByText("Quiz z karty")).not.toBeInTheDocument();
    });
  });

  describe("when the quiz arrives", () => {
    it("drops the shapes of its sections with those of its band", async () => {
      const { rerender } = render(
        toLanding({ status: SurveyLoadStatus.Loading }),
      );

      expect(
        screen.getByTestId("quiz-landing-content-skeleton"),
      ).toBeInTheDocument();

      rerender(toLanding(READY));

      await waitFor(() =>
        expect(
          screen.queryByTestId("quiz-landing-content-skeleton"),
        ).not.toBeInTheDocument(),
      );
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz that could not be read", () => {
    it("shows the error with its retry only", () => {
      renderLanding({ status: SurveyLoadStatus.Failed });

      expect(screen.getByRole("alert")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Spróbuj ponownie" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz that is ready", () => {
    it("shows the page of the quiz", () => {
      renderLanding({
        status: SurveyLoadStatus.Ready,
        survey: createSurvey({ name: "Quiz Tożsamościowy" }),
      });

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
      for (const link of screen.getAllByRole("link", {
        name: "Rozwiąż quiz",
      })) {
        expect(link).toHaveAttribute("href", "/surveys/mypolitics");
      }
      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  describe("while the quiz's card grows into the page", () => {
    it("names the top of the page as the card's picture", () => {
      const { container } = render(
        toLanding({ status: SurveyLoadStatus.Loading }),
      );

      expect(getTopFrame(container)?.style.viewTransitionName).toBe(
        "quiz-mypolitics",
      );
      expect(getTopFrame(container)).toContainElement(
        screen.getByRole("status"),
      );
    });

    it("keeps the same frame when the quiz arrives, with its band in it", () => {
      const { container, rerender } = render(
        toLanding({ status: SurveyLoadStatus.Loading }),
      );
      const frame = getTopFrame(container);

      rerender(toLanding(READY));

      expect(getTopFrame(container)).toBe(frame);
      expect(frame).toContainElement(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      );
    });
  });

  describe("given no transition", () => {
    it("names nothing", () => {
      const { container } = renderLanding(READY);

      expect(getTopFrame(container)).toBeNull();
    });
  });
});
