import { act, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeHero } from "./HomeHero";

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

const renderHero = (quiz = createCatalogueQuiz()) =>
  renderWithI18n(
    <MemoryRouter>
      <HomeHero quiz={quiz} />
    </MemoryRouter>,
  );

const getTrack = () => screen.getByTestId("quiz-orientation-track");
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
      ).toHaveAttribute("href", "/surveys/mypolitics");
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

  describe("given the hero on screen", () => {
    it("moves its identities one place after its wait", () => {
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(4000));

      expect(getTrack()).toHaveClass(SHIFTED);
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
  });

  describe("given reduced motion", () => {
    it("never moves its identities", () => {
      stubReducedMotion(true);
      renderHero();
      showHero();

      act(() => vi.advanceTimersByTime(20_000));

      expect(getTrack()).not.toHaveClass(SHIFTED);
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
