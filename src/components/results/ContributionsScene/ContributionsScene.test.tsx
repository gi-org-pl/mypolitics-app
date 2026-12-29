import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
  RESULT_REGION,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { ContributionsScene } from "./ContributionsScene";
import type { ContributionsSceneProps } from "./ContributionsScene.types";
import { getPointPosition } from "./utils/getPointPosition";

const renderContributions = (props: Partial<ContributionsSceneProps> = {}) =>
  renderScene(
    <ContributionsScene
      contributions={RESULT_CONTRIBUTIONS}
      horizontalName="gospodarczo"
      verticalName="światopoglądowo"
      position={getPointPosition(RESULT_CONTRIBUTIONS.position)}
      centreName="Centrum"
      {...props}
    />,
  );

const getDot = () => {
  const { left, top } = screen.getByTestId("contributions-dot").style;

  return [Number.parseFloat(left), Number.parseFloat(top)];
};

const getHidden = () =>
  screen
    .getAllByTestId("contributions-arrow")
    .map(({ style }) => style.opacity === "0");

const switchCategory = (name: string) =>
  fireEvent.click(screen.getByRole("switch", { name }));

describe("<ContributionsScene />", () => {
  beforeEach(() => {
    stubReducedMotion(true);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("shows the whole way to the result, with every category in it", () => {
    renderContributions({ region: RESULT_REGION });

    expect(getHidden()).toEqual([false, false]);
    expect(screen.getByTestId("contributions-region")).toBeInTheDocument();
    expect(screen.queryByTestId("own-place")).toBeNull();
    expect(screen.getByText("Suma tych przesunięć to Twoje miejsce.")).toBe(
      screen.getByRole("status"),
    );

    for (const control of screen.getAllByRole("switch"))
      expect(control).toBeChecked();
  });

  describe("when it opens", () => {
    it("walks the way once, category by category", () => {
      stubReducedMotion(false);
      vi.useFakeTimers();
      renderContributions({ region: RESULT_REGION });

      const start = getDot();

      expect(getHidden()).toEqual([true, true]);
      expect(screen.queryByTestId("contributions-region")).toBeNull();

      act(() => vi.advanceTimersByTime(400));

      const middle = getDot();

      expect(getHidden()).toEqual([false, true]);
      expect(middle).not.toEqual(start);

      act(() => vi.advanceTimersByTime(600));

      expect(getHidden()).toEqual([false, false]);
      expect(getDot()).not.toEqual(middle);
      expect(screen.getByTestId("contributions-region")).toBeInTheDocument();
    });
  });

  describe("when a category is left out", () => {
    it("moves the point to where the result would be without it, and keeps the result", () => {
      renderContributions({ region: RESULT_REGION });

      const [left, top] = getDot();

      switchCategory("Gospodarka");

      const ring = screen.getByTestId("own-place");

      expect(getHidden()).toEqual([false, true]);
      expect(getDot()[0]).toBeGreaterThan(left);
      expect(getDot()[1]).toBeLessThan(top);
      expect(Number.parseFloat(ring.style.left)).toBeCloseTo(left);
      expect(Number.parseFloat(ring.style.top)).toBeCloseTo(top);
      expect(screen.queryByTestId("contributions-region")).toBeNull();
      expect(screen.getByRole("status")).toHaveTextContent(
        "Tu byłby wynik bez kategorii „Gospodarka”.",
      );
      expect(
        screen.getByRole("img", {
          name: "1. Światopogląd: lekko w prawo i wyraźnie w dół.",
        }),
      ).toBeInTheDocument();
    });

    it("moves it even while the way is still being walked", () => {
      stubReducedMotion(false);
      vi.useFakeTimers();
      renderContributions();
      switchCategory("Światopogląd");

      expect(getHidden()).toEqual([true, false]);
    });
  });

  describe("when every category is left out", () => {
    it("brings the point back to the centre", () => {
      renderContributions();
      switchCategory("Światopogląd");
      switchCategory("Gospodarka");

      expect(getHidden()).toEqual([true, true]);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Tu byłby wynik bez tych kategorii.",
      );
      expect(screen.getByTestId("nolan-scene-title")).toHaveTextContent(
        "Centrum",
      );
    });
  });

  describe("when the way back is used", () => {
    it("puts every category back", () => {
      const { goBack } = renderContributions();
      const before = getDot();

      switchCategory("Światopogląd");
      goBack();

      expect(getDot()).toEqual(before);
      expect(getHidden()).toEqual([false, false]);
      expect(screen.queryByTestId("own-place")).toBeNull();
      expect(
        screen.queryByRole("button", { name: "Wróć do wyniku" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("when the last category left out is put back", () => {
    it("is the result again, with nothing to go back from", () => {
      renderContributions();
      switchCategory("Światopogląd");
      switchCategory("Światopogląd");

      expect(
        screen.queryByRole("button", { name: "Wróć do wyniku" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a result whose answers moved nothing", () => {
    it("says so and has nothing to leave out", () => {
      renderContributions({ contributions: NOTHING_MOVED, position: null });

      expect(screen.queryAllByRole("switch")).toHaveLength(0);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Odpowiedzi prawie nie przesunęły pozycji.",
      );
      expect(
        screen.getByText(
          "Światopogląd, Ustrój, Gospodarka, Polityka zagraniczna: prawie bez wpływu.",
        ),
      ).toBeInTheDocument();
      expect(screen.queryAllByTestId("contributions-answer")).toHaveLength(0);
    });
  });
});
