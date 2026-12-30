import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HOME_HERO_SAMPLE_SLIDE_MS } from "@/constants/home";
import { MOTION_DURATION_MS } from "@/constants/motion";
import { setMotionPaused } from "@/utils/motion/setMotionPaused";
import { storeSurveyRecord } from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeHero } from "./HomeHero";
import { SAMPLE_CONFIDENCE_MIN, SAMPLE_STEP_MS } from "./HomeHero.constants";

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

// The hero's sightings, reported by the test.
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

const renderHero = (quiz = createCatalogueQuiz({ slug: "qt-2025" })) =>
  renderWithI18n(
    <MemoryRouter>
      <HomeHero quiz={quiz} />
    </MemoryRouter>,
  );

const toHero = (isLoading: boolean) => (
  <I18nProvider i18n={i18n}>
    <MemoryRouter>
      <HomeHero
        quiz={isLoading ? undefined : createCatalogueQuiz({ slug: "qt-2025" })}
      />
    </MemoryRouter>
  </I18nProvider>
);

const getTrack = () => screen.getByTestId("quiz-orientation-track");
const getSampleNames = () =>
  screen
    .getAllByTestId("home-hero-sample-name")
    .map((name) => name.textContent);
const SHIFTED = "-translate-x-(--row-step)";

describe("<HomeHero />", () => {
  let showHero: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0);
    stubReducedMotion(false);
    showHero = stubIntersection();
  });

  afterEach(() => {
    act(() => setMotionPaused(false));
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe("given the identity quiz", () => {
    it("has one heading, the quiz's logo named by the quiz", () => {
      renderHero();

      expect(screen.getAllByRole("heading")).toHaveLength(1);
      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
    });

    it("lists the quiz's facts and starts its questionnaire", () => {
      renderHero();

      expect(screen.getByText("102 pytania")).toBeInTheDocument();
      expect(screen.getByText("398 tys. rozwiązań")).toBeInTheDocument();
      expect(screen.getByText("ok. 15 min")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveAttribute("href", "/surveys/qt-2025");
    });

    it("draws the quiz's pattern in the brand blues", () => {
      const { container } = renderHero();

      expect(container.querySelector("[data-style]")).not.toBeNull();
      expect(
        screen
          .getByTestId("quiz-orientation-row")
          .style.getPropertyValue("--orientation-row-base"),
      ).toMatch(/^#/);
    });

    it("shows the sample identity as an example result", () => {
      renderHero();

      expect(
        screen.getByRole("figure", { name: "Przykładowy wynik" }),
      ).toHaveTextContent("Zielony postępowiec");
      expect(screen.getByText("87% pewności")).toBeInTheDocument();
    });

    it("lines the quiz's identities along the bottom, hidden from assistive technology", () => {
      renderHero();

      expect(screen.getByTestId("quiz-orientation-row")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(screen.getByTestId("quiz-orientation-row")).toHaveClass(
        "md:[--row-size:52px]",
      );
    });
  });

  describe("given a begun quiz whose slug the app does not know", () => {
    afterEach(() => localStorage.clear());

    it("offers to continue it by its project", () => {
      storeSurveyRecord("project-of-the-api", { answers: 2 });
      renderHero(
        createCatalogueQuiz({ slug: "woda", projectId: "project-of-the-api" }),
      );

      expect(
        screen.getByRole("link", { name: "Kontynuuj quiz" }),
      ).toHaveAttribute("href", "/surveys/woda");
    });
  });

  describe("given the hero on screen", () => {
    it("moves its identities one place after its wait", () => {
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(4000));

      expect(getTrack()).toHaveClass(SHIFTED);
    });

    it("slides another identity of the quiz into the example after its beat", () => {
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(SAMPLE_STEP_MS - 1));
      expect(getSampleNames()).toEqual(["Zielony postępowiec"]);

      act(() => vi.advanceTimersByTime(1));
      expect(getSampleNames()).toEqual([
        "Zielony postępowiec",
        "Wolnościowiec",
      ]);

      act(() => vi.advanceTimersByTime(HOME_HERO_SAMPLE_SLIDE_MS));
      expect(getSampleNames()).toEqual(["Wolnościowiec"]);
      expect(screen.getByText(`${SAMPLE_CONFIDENCE_MIN}%`)).toBeInTheDocument();
    });

    it("keeps telling assistive technology the same example", () => {
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(SAMPLE_STEP_MS * 3));

      expect(screen.getByText("87% pewności")).toHaveClass("sr-only");
    });
  });

  describe("while the hero is off screen", () => {
    it("keeps the example", () => {
      renderHero();

      act(() => vi.advanceTimersByTime(SAMPLE_STEP_MS * 3));

      expect(getSampleNames()).toEqual(["Zielony postępowiec"]);
    });
  });

  describe("while a mouse points at the hero", () => {
    it("keeps its identities in place", () => {
      const { container } = renderHero();
      showHero();

      fireEvent.pointerEnter(container.querySelector("section") as Element, {
        pointerType: "mouse",
      });
      act(() => vi.advanceTimersByTime(10_000));

      expect(getTrack()).not.toHaveClass(SHIFTED);
    });

    it("keeps the example", () => {
      const { container } = renderHero();
      showHero();

      fireEvent.pointerEnter(container.querySelector("section") as Element, {
        pointerType: "mouse",
      });
      act(() => vi.advanceTimersByTime(SAMPLE_STEP_MS * 3));

      expect(getSampleNames()).toEqual(["Zielony postępowiec"]);
    });
  });

  describe("while the focus is in the hero", () => {
    it("keeps the example until the focus leaves", () => {
      renderHero();
      showHero();

      act(() => screen.getByRole("link", { name: "Rozpocznij quiz" }).focus());
      act(() => vi.advanceTimersByTime(SAMPLE_STEP_MS * 3));
      expect(getSampleNames()).toEqual(["Zielony postępowiec"]);

      act(() => screen.getByRole("link", { name: "Rozpocznij quiz" }).blur());
      act(() => vi.advanceTimersByTime(SAMPLE_STEP_MS));
      expect(getSampleNames()).toContain("Wolnościowiec");
    });
  });

  describe("given reduced motion", () => {
    it("never moves its identities", () => {
      stubReducedMotion(true);
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(20_000));

      expect(getTrack()).not.toHaveClass(SHIFTED);
    });

    it("shows the one example, still", () => {
      stubReducedMotion(true);
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(20_000));

      expect(getSampleNames()).toEqual(["Zielony postępowiec"]);
      expect(screen.getByTestId("home-hero-sample-example")).toHaveAttribute(
        "data-motion",
        "none",
      );
    });
  });

  describe("after the stop-motion button", () => {
    it("shows the one example, still", () => {
      act(() => setMotionPaused(true));
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(20_000));

      expect(getSampleNames()).toEqual(["Zielony postępowiec"]);
    });
  });

  describe("while the quiz is read", () => {
    it("holds the places of its text, its example and its orientations, and offers no quiz", () => {
      render(toHero(true));

      expect(
        screen.getByTestId("home-hero-intro-skeleton"),
      ).toBeInTheDocument();
      expect(screen.queryByRole("heading")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(
        screen.getByTestId("home-hero-sample-skeleton"),
      ).toBeInTheDocument();
      expect(
        screen.getByTestId("skeleton-orientation-row"),
      ).toBeInTheDocument();
      expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    });
  });

  describe("when the quiz arrives", () => {
    it("shows its text, its example and its orientations at once and drops their shapes after the fade", () => {
      const { rerender } = render(toHero(true));

      rerender(toHero(false));

      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Rozpocznij quiz" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("figure")).toBeInTheDocument();
      expect(getSampleNames()).toEqual(["Zielony postępowiec"]);
      expect(screen.getByTestId("quiz-orientation-row")).toBeInTheDocument();

      act(() => vi.advanceTimersByTime(MOTION_DURATION_MS));

      expect(
        screen.queryByTestId("home-hero-intro-skeleton"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("home-hero-sample-skeleton"),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("skeleton-orientation-row"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a quiz without the sample identity or any orientation", () => {
    it("shows no example and no row", () => {
      renderHero(createCatalogueQuiz({ orientations: [] }));

      expect(screen.queryByRole("figure")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("quiz-orientation-row"),
      ).not.toBeInTheDocument();
    });
  });
});
