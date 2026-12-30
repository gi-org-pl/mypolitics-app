import { act, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  AXIS_SOURCE,
  OTHER_AXIS_SOURCE,
  UNANSWERED_AXIS_SOURCE,
} from "@/utils/module-scene/axisSource.fixtures";
import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import { SCENE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { DoubleAxisScene } from "./DoubleAxisScene";

const OWN_BAR = "Eurosceptycyzm: 36%, Federalizm: 64%";

const drawScene = (source: ResultSource | null, module = SCENE_AXIS) =>
  renderScene(
    <ResultSourceContext value={source}>
      <DoubleAxisScene module={module} />
    </ResultSourceContext>,
  );

const pick = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getTitles = () =>
  screen
    .queryAllByRole("heading", { level: 3 })
    .map(({ textContent }) => textContent);

const getStatus = () => screen.getByRole("status");

const getBar = () =>
  within(screen.getByTestId("scene-stage")).getByRole("img", {
    name: /^Eurosceptycyzm: /,
  });

describe("<DoubleAxisScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the person's own result", () => {
    it("shows the bar of the card, the side that leads, and its answers first", () => {
      drawScene(AXIS_SOURCE);

      expect(getBar()).toHaveAccessibleName(OWN_BAR);
      expect(getStatus()).toHaveTextContent("Przewaga: Federalizm");
      expect(
        screen.getByRole("button", { name: "Federalizm" }),
      ).toHaveAttribute("aria-pressed", "true");
      expect(getTitles()).toEqual([
        "Punkty dla: Federalizm 5 odpowiedzi",
        "Punkty dla: Eurosceptycyzm 2 odpowiedzi",
        "Bez punktów 1 odpowiedź",
      ]);
    });
  });

  describe("when the other side is picked", () => {
    it("puts its answers first, and the result stays", () => {
      drawScene(AXIS_SOURCE);
      pick("Eurosceptycyzm");

      expect(getTitles()[0]).toBe("Punkty dla: Eurosceptycyzm 2 odpowiedzi");
      expect(getStatus()).toHaveTextContent("Przewaga: Federalizm");
      expect(getBar()).toHaveAccessibleName(OWN_BAR);
    });
  });

  describe("given a picker of the axis itself", () => {
    it("draws it in place of the sides, and explains the side that leads", () => {
      renderScene(
        <ResultSourceContext value={AXIS_SOURCE}>
          <DoubleAxisScene module={SCENE_AXIS} picker={<p>Wybór osi</p>} />
        </ResultSourceContext>,
      );

      expect(screen.getByText("Wybór osi")).toBeVisible();
      expect(
        screen.queryByRole("group", { name: "Strony osi" }),
      ).not.toBeInTheDocument();
      expect(getTitles()[0]).toBe("Punkty dla: Federalizm 5 odpowiedzi");
    });
  });

  describe("given a bar whose sides are read separately", () => {
    it("shows the percent of each, and says how to read them", () => {
      drawScene(AXIS_SOURCE, { ...SCENE_AXIS, axisScale: "separate" });

      expect(getBar()).toHaveAccessibleName(
        "Eurosceptycyzm: 38%, Federalizm: 69%",
      );
      expect(getStatus()).toHaveTextContent("Każda strona liczy się osobno");
    });
  });

  describe("given a result whose answers are not shown", () => {
    it.each([
      ["somebody else's", OTHER_AXIS_SOURCE],
      ["saved without answers", UNANSWERED_AXIS_SOURCE],
      ["an example", null],
    ])(
      "draws the bar with its rule, no answer and nothing to pick: %s",
      (_, source) => {
        drawScene(source);

        expect(getBar()).toHaveAccessibleName(OWN_BAR);
        expect(getStatus()).toHaveTextContent(
          "Odpowiedzi dały punkty obu stronom.",
        );
        expect(getTitles()).toEqual([]);
        expect(
          screen.queryByRole("group", { name: "Strony osi" }),
        ).not.toBeInTheDocument();
      },
    );
  });

  describe("given the points still fly", () => {
    it("goes from the middle to the result once, and only then says it", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      drawScene(AXIS_SOURCE);

      const look = () => [
        getBar().getAttribute("aria-label"),
        getStatus().dataset.shown,
      ];

      expect(look()).toEqual(["Eurosceptycyzm: 50%, Federalizm: 50%", "false"]);

      act(() => vi.advanceTimersByTime(1400));
      expect(look()).toEqual([OWN_BAR, "false"]);

      act(() => vi.advanceTimersByTime(300));
      expect(look()).toEqual([OWN_BAR, "true"]);

      pick("Eurosceptycyzm");
      expect(look()).toEqual([OWN_BAR, "true"]);
    });
  });
});
