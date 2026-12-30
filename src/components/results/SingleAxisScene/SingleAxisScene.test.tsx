import { act, screen } from "@testing-library/react";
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
import { SCENE_SINGLE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { SingleAxisScene } from "./SingleAxisScene";

const drawScene = (source: ResultSource | null) =>
  renderScene(
    <ResultSourceContext value={source}>
      <SingleAxisScene module={SCENE_SINGLE_AXIS} />
    </ResultSourceContext>,
  );

const getTitles = () =>
  screen
    .queryAllByRole("heading", { level: 3 })
    .map(({ textContent }) => textContent);

const getStatus = () => screen.getByRole("status");

describe("<SingleAxisScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the person's own result", () => {
    it("shows the bar of the card, its percent in words, and the answers behind it", () => {
      drawScene(AXIS_SOURCE);

      expect(
        screen.getByRole("img", { name: "Życie w zieleni: 44%" }),
      ).toBeInTheDocument();
      expect(getStatus()).toHaveTextContent("44% możliwych punktów");
      expect(getTitles()).toEqual([
        "Z punktami 3 odpowiedzi",
        "Bez punktów 2 pytania",
      ]);
      expect(screen.getByText("2 z 2 pkt")).toBeVisible();
    });
  });

  describe("given a result whose answers are not shown", () => {
    it.each([
      ["somebody else's", OTHER_AXIS_SOURCE],
      ["saved without answers", UNANSWERED_AXIS_SOURCE],
      ["an example", null],
    ])("draws the bar with its rule and no answer: %s", (_, source) => {
      drawScene(source);

      expect(
        screen.getByRole("img", { name: "Życie w zieleni: 44%" }),
      ).toBeInTheDocument();
      expect(getStatus()).toHaveTextContent("Tyle dały odpowiedzi.");
      expect(getTitles()).toEqual([]);
    });
  });

  describe("given the points still fly", () => {
    it("fills the bar with them, and says the result once it is full", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      drawScene(AXIS_SOURCE);

      const look = () => [
        screen
          .getByRole("img", { name: /^Życie w zieleni: / })
          .getAttribute("aria-label"),
        getStatus().dataset.shown,
      ];

      expect(look()).toEqual(["Życie w zieleni: 0%", "false"]);

      act(() => vi.advanceTimersByTime(800));
      expect(look()).toEqual(["Życie w zieleni: 15%", "false"]);

      act(() => vi.advanceTimersByTime(700));
      expect(look()).toEqual(["Życie w zieleni: 44%", "true"]);
    });
  });
});
