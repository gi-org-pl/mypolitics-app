import { act, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizLearnMap } from "./QuizLearnMap";

const LABEL =
  "Odpowiedzi przesuwają kropkę po mapie poglądów, aż stanie blisko środka mapy.";

const renderMap = (isPlaying?: boolean) =>
  renderWithI18n(
    <QuizLearnMap
      quadrants={{}}
      centreLabel="Centrowy"
      isPlaying={isPlaying}
    />,
  );

const getShownAnswers = () =>
  screen
    .getAllByRole("listitem", { hidden: true })
    .filter((answer) => answer.dataset.shown === "true").length;

const getCentreLabel = () => screen.getByText("Centrowy");

describe("<QuizLearnMap />", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false })),
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("before it plays", () => {
    it("is one described image, with no answer in yet and no name of the middle", () => {
      renderMap(false);

      expect(screen.getByRole("img", { name: LABEL })).toBeInTheDocument();
      expect(getShownAnswers()).toBe(0);
      expect(getCentreLabel()).toHaveAttribute("data-shown", "false");
    });
  });

  describe("when it plays", () => {
    it("brings the answers in one by one, ends on the name of the middle, rests there and plays again", () => {
      renderMap(true);

      act(() => vi.advanceTimersByTime(800));

      expect(getShownAnswers()).toBe(1);

      act(() => vi.advanceTimersByTime(800 * 3));

      expect(getShownAnswers()).toBe(4);
      expect(getCentreLabel()).toHaveAttribute("data-shown", "true");

      act(() => vi.advanceTimersByTime(2399));

      expect(getShownAnswers()).toBe(4);

      act(() => vi.advanceTimersByTime(1));

      expect(getShownAnswers()).toBe(0);
      expect(getCentreLabel()).toHaveAttribute("data-shown", "false");
    });
  });

  describe("under reduced motion", () => {
    it("shows the last frame at once", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );
      renderMap(false);

      expect(getShownAnswers()).toBe(4);
      expect(getCentreLabel()).toHaveAttribute("data-shown", "true");
    });
  });

  describe("given a centrist result", () => {
    it("fills no quadrant of the map", () => {
      vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: true })),
      );
      const { container } = renderMap();

      expect(container.querySelector("[data-filled=true]")).toBeNull();
    });
  });
});
