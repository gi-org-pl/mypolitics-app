import { act, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createPageTransitionWrapper } from "@/utils/vitest/createPageTransitionWrapper";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizCardTile } from "./QuizCardTile";

type Callback = (entries: { isIntersecting: boolean }[]) => void;

const stubReducedMotion = (matches: boolean) =>
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );

const stubIntersection = () => {
  const callbacks: Callback[] = [];

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: Callback) {
        callbacks.push(callback);
      }

      observe() {}

      disconnect() {}
    },
  );

  return () =>
    act(() => {
      for (const callback of callbacks) callback([{ isIntersecting: true }]);
    });
};

const renderTile = (quiz = createCatalogueQuiz()) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizCardTile quiz={quiz} />
    </MemoryRouter>,
  );

const getTrack = () => screen.getByTestId("quiz-orientation-track");

describe("<QuizCardTile />", () => {
  let showCard: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
    stubReducedMotion(false);
    showCard = stubIntersection();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe("given a quiz", () => {
    it("is one link to the quiz's page, named by the quiz and described by its facts", () => {
      renderTile();

      const link = screen.getByRole("link", { name: "Quiz Tożsamościowy" });

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(link).toHaveAttribute("href", "/quizzes/mypolitics");
      expect(link).toHaveAccessibleDescription(
        "102 pytania 398 tys. rozwiązań ok. 15 min",
      );
    });

    it("draws the quiz's background, the heading and the orientation row on the quiz's base colour", () => {
      const { container } = renderTile();

      expect(container.querySelector("[data-style]")).not.toBeNull();
      expect(
        screen.getByRole("heading", { level: 3, name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
      expect(screen.getByTestId("quiz-orientation-row")).toBeInTheDocument();
      expect(
        screen
          .getByTestId("quiz-orientation-row")
          .style.getPropertyValue("--orientation-row-base"),
      ).toMatch(/^#/);
    });

    it("fills its grid cell", () => {
      renderTile();

      expect(screen.getByRole("link").closest(".group")).toHaveClass(
        "size-full",
      );
    });

    it("plays the movement of its start button while it is pointed at, focused or pressed", () => {
      renderTile();

      expect(screen.getByRole("link").closest(".group")).toHaveClass(
        "group/start",
      );
    });
  });

  describe("given a quiz with a logo", () => {
    it("shows the logo as its title", () => {
      renderTile(
        createCatalogueQuiz({ name: "Wyborczy 2023", logoUrl: "/logo.svg" }),
      );

      expect(
        screen.getByRole("link", { name: "Wyborczy 2023" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("img", { name: "Wyborczy 2023" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a quiz without orientations or facts", () => {
    it("has no row and no description", () => {
      renderTile(
        createCatalogueQuiz({
          orientations: [],
          questionCount: 0,
          takers: undefined,
          minutes: undefined,
        }),
      );

      expect(
        screen.queryByTestId("quiz-orientation-row"),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("link")).not.toHaveAttribute("aria-describedby");
    });
  });

  describe("given the card on screen", () => {
    it("moves its row one place after its wait", () => {
      renderTile();
      showCard();

      act(() => vi.advanceTimersByTime(4000));

      expect(getTrack()).toHaveClass("-translate-x-(--row-step)");
    });
  });

  describe("while a mouse points at the card", () => {
    it("keeps its row in place", () => {
      renderTile();
      showCard();

      fireEvent.pointerEnter(screen.getByRole("link"), {
        pointerType: "mouse",
      });
      act(() => vi.advanceTimersByTime(10_000));

      expect(getTrack()).not.toHaveClass("-translate-x-(--row-step)");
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
            <QuizCardTile quiz={createCatalogueQuiz()} />
          </PageTransition>
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("link").closest<HTMLElement>(".group")?.style
          .viewTransitionName,
      ).toBe("quiz-mypolitics");
    });
  });

  describe("given an example quiz, published nowhere", () => {
    it("has its heading with no link and no play mark", () => {
      renderTile(createCatalogueQuiz({ isExample: true }));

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
