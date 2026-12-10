import { act, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizCardRow } from "./QuizCardRow";

const renderRow = (quiz = createCatalogueQuiz()) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizCardRow quiz={quiz} />
    </MemoryRouter>,
  );

describe("<QuizCardRow />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
    // Without IntersectionObserver the row counts as on screen.
    vi.stubGlobal("IntersectionObserver", undefined);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe("given a quiz", () => {
    it("is one link to the quiz's page with the thumbnail, the name, the questions and the time", () => {
      renderRow();

      const link = screen.getByRole("link", { name: "Quiz Tożsamościowy" });

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(link).toHaveAttribute("href", "/quizzes/mypolitics");
      expect(link).toHaveAccessibleDescription("102 pytania ok. 15 min");
      expect(screen.getByRole("heading", { level: 3 })).toHaveClass(
        "wrap-break-word",
      );
      expect(screen.getByTestId("quiz-thumbnail-track")).toBeInTheDocument();
    });
  });

  describe("given a quiz that only knows its questions and takers", () => {
    it("plays the movement of its start button while it is pointed at, focused or pressed", () => {
      renderRow();

      expect(screen.getByRole("link").closest(".group")).toHaveClass(
        "group/start",
      );
    });

    it("keeps the takers", () => {
      renderRow(createCatalogueQuiz({ minutes: undefined }));

      expect(screen.getByRole("link")).toHaveAccessibleDescription(
        "102 pytania 398 tys. rozwiązań",
      );
    });
  });

  describe("after the wait", () => {
    it("slides the next orientation into the thumbnail", () => {
      renderRow();

      act(() => vi.advanceTimersByTime(4000));

      expect(screen.getByTestId("quiz-thumbnail-track")).toHaveClass(
        "-translate-x-16",
      );
    });
  });

  describe("given a quiz without facts", () => {
    it("has no description", () => {
      renderRow(
        createCatalogueQuiz({
          questionCount: 0,
          takers: undefined,
          minutes: undefined,
        }),
      );

      expect(screen.getByRole("link")).not.toHaveAttribute("aria-describedby");
    });
  });

  describe("while the page of its quiz comes", () => {
    it("names its picture to grow into the band of that page", () => {
      const PageTransition = createPageTransitionWrapper(
        "/",
        "/quizzes/mypolitics",
      );

      renderWithI18n(
        <MemoryRouter>
          <PageTransition>
            <QuizCardRow quiz={createCatalogueQuiz()} />
          </PageTransition>
        </MemoryRouter>,
      );

      expect(
        screen
          .getByRole("link")
          .closest(".group")
          ?.querySelector<HTMLElement>("[aria-hidden]")?.style
          .viewTransitionName,
      ).toBe("quiz-mypolitics");
    });
  });

  describe("given an example quiz, published nowhere", () => {
    it("has its heading with no link and no play mark", () => {
      renderRow(createCatalogueQuiz({ isExample: true }));

      expect(
        screen.getByRole("heading", { name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(
        document.querySelector("[data-start-bars]"),
      ).not.toBeInTheDocument();
    });
  });
});
