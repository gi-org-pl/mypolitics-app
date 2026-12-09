import { act, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeEditorIllustration } from "./HomeEditorIllustration";
import type { EditorLoopFrame } from "./HomeEditorIllustration.types";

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

// The illustration's sightings, reported by the test.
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

const renderIllustration = (frame?: EditorLoopFrame) =>
  renderWithI18n(<HomeEditorIllustration frame={frame} />);

const getIllustration = () => screen.getByTestId("home-editor-illustration");
const getSlots = () => screen.getAllByTestId("orientation-slot");
const getPoolVariants = () =>
  screen
    .getAllByTestId("orientation-pill")
    .slice(0, 2)
    .map((pill) => pill.dataset.variant);
const getDraggedPill = () =>
  screen.queryByTestId("editor-illustration-dragged-pill");

describe("<HomeEditorIllustration />", () => {
  let showIllustration: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
    showIllustration = stubIntersection();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("when it is rendered", () => {
    it("is a picture hidden from assistive technology and out of reach of the keyboard", () => {
      renderIllustration();

      expect(getIllustration()).toHaveAttribute("aria-hidden", "true");
      expect(getIllustration()).toHaveAttribute("inert");
    });

    it("shows the pool of two orientations beside the two answers, with the editor's own pills and slots", () => {
      renderIllustration();

      const illustration = getIllustration();

      expect(
        within(illustration).getAllByText(/Rowerzysta|Kierowca/),
      ).toHaveLength(2);
      expect(within(illustration).getByText("Zgadzam się")).toBeVisible();
      expect(within(illustration).getByText("Nie zgadzam się")).toBeVisible();
      expect(getSlots()).toHaveLength(2);
      expect(getPoolVariants()).toEqual(["pool", "pool"]);
    });
  });

  describe("given it is on screen", () => {
    it("lifts the first pill, carries it to the lit first answer and drops it there", () => {
      renderIllustration();
      showIllustration();

      act(() => vi.advanceTimersByTime(800));
      expect(getIllustration()).toHaveAttribute("data-frame", "lift");
      expect(getPoolVariants()).toEqual(["trace", "pool"]);
      expect(getDraggedPill()).toBeInTheDocument();

      act(() => vi.advanceTimersByTime(150));
      expect(getIllustration()).toHaveAttribute("data-frame", "over");
      expect(getSlots()[0]).toHaveAttribute("data-drop-target", "true");
      expect(getSlots()[1]).not.toHaveAttribute("data-drop-target");

      act(() => vi.advanceTimersByTime(650));
      expect(getIllustration()).toHaveAttribute("data-frame", "dropped");
      expect(getDraggedPill()).not.toBeInTheDocument();
      expect(
        within(getSlots()[0]).getByTestId("orientation-pill"),
      ).toHaveTextContent("Rowerzysta");
      expect(getPoolVariants()).toEqual(["pool", "pool"]);
    });
  });

  describe("given reduced motion", () => {
    it("shows the pill dropped on the first answer, and never moves", () => {
      stubReducedMotion(true);
      renderIllustration();
      showIllustration();

      act(() => vi.advanceTimersByTime(10_000));

      expect(getIllustration()).toHaveAttribute("data-frame", "dropped");
      expect(
        within(getSlots()[0]).getByTestId("orientation-pill"),
      ).toHaveTextContent("Rowerzysta");
    });
  });

  describe("given a frame", () => {
    it("shows that frame", () => {
      renderIllustration("over");

      expect(getIllustration()).toHaveAttribute("data-frame", "over");
      expect(getSlots()[0]).toHaveAttribute("data-drop-target", "true");
    });
  });
});
