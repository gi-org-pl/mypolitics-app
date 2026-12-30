import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import {
  COMPASS_SOURCE,
  OTHER_COMPASS_SOURCE,
  SOURCE_COMPASS,
  UNANSWERED_COMPASS_SOURCE,
} from "@/utils/module-scene/compassSource.fixtures";
import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import { SCENE_COMPASS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { NolanScene } from "./NolanScene";

const drawScene = (
  source: ResultSource | null,
  module: ResolvedModuleOf<"nolan_chart"> = SOURCE_COMPASS,
) =>
  renderScene(
    <ResultSourceContext value={source}>
      <NolanScene module={module} />
    </ResultSourceContext>,
  );

const pick = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getTitles = () =>
  screen
    .queryAllByRole("heading", { level: 3 })
    .map(({ textContent }) => textContent);

const getStatus = () => screen.getByRole("status");

const getPicker = () =>
  screen.queryByRole("group", { name: "Kategorie pytań" });

describe("<NolanScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the person's own compass", () => {
    it("names the place and lists the answers that led to it", () => {
      drawScene(COMPASS_SOURCE);

      expect(getStatus()).toHaveTextContent("Miasto kompaktowe");
      expect(getStatus()).toHaveTextContent("Najdalej: Zabudowa.");
      expect(getTitles()).toEqual([
        "W stronę wyniku 8 odpowiedzi",
        "W przeciwną stronę 2 odpowiedzi",
        "Bez wpływu 1 pytanie",
      ]);
    });

    it("has nothing to drag and no category to switch off", () => {
      drawScene(COMPASS_SOURCE);

      expect(screen.queryByRole("slider")).toBeNull();
      expect(screen.queryByRole("switch")).toBeNull();
    });
  });

  describe("when a category is picked", () => {
    it("says how it moved the point and lists its answers alone", () => {
      drawScene(COMPASS_SOURCE);
      pick("Transport");

      expect(getStatus()).toHaveTextContent("Transport");
      expect(getStatus()).toHaveTextContent(
        "Pytania z tej kategorii przesunęły punkt wyraźnie w lewo.",
      );
      expect(getTitles()).toEqual([
        "W stronę wyniku 3 odpowiedzi",
        "W przeciwną stronę 1 odpowiedź",
        "Bez wpływu 1 pytanie",
      ]);
    });

    it("keeps its arrow, and the others step back", () => {
      drawScene(COMPASS_SOURCE);
      pick("Transport");

      expect(
        screen
          .getAllByTestId("contributions-arrow")
          .map(({ style }) => style.opacity),
      ).toEqual(["1", "0.25", "0.25"]);
    });

    it("explains also the one that hardly moved the point", () => {
      drawScene(COMPASS_SOURCE);
      pick("Zabytki");

      expect(getStatus()).toHaveTextContent("prawie nie przesunęły punktu");
      expect(getTitles()).toEqual([
        "W stronę wyniku 1 odpowiedź",
        "W przeciwną stronę 1 odpowiedź",
      ]);
    });

    it("goes back to the whole result", () => {
      drawScene(COMPASS_SOURCE);
      pick("Transport");
      pick("Cały wynik");

      expect(getStatus()).toHaveTextContent("Miasto kompaktowe");
    });
  });

  describe("given somebody else's compass", () => {
    it("shows the way with its categories, and no answer", () => {
      drawScene(OTHER_COMPASS_SOURCE);

      expect(getStatus()).toHaveTextContent("Miasto kompaktowe");
      expect(screen.getAllByTestId("contributions-arrow")).toHaveLength(3);
      expect(getTitles()).toEqual([]);
    });
  });

  describe("given a compass nobody knows the way of", () => {
    it.each([
      ["saved without answers", UNANSWERED_COMPASS_SOURCE],
      ["an example", null],
    ])("shows the place alone: %s", (_, source) => {
      drawScene(source, SCENE_COMPASS);

      expect(getStatus()).toHaveTextContent("Miasto kompaktowe");
      expect(screen.queryAllByTestId("contributions-arrow")).toEqual([]);
      expect(getPicker()).toBeNull();
      expect(getTitles()).toEqual([]);
    });
  });

  describe("given the point still walks", () => {
    it("names the place once it is there, and picks without walking again", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      drawScene(COMPASS_SOURCE);

      expect(getStatus().dataset.shown).toBe("false");

      for (let step = 0; step < 4; step += 1)
        act(() => vi.advanceTimersByTime(700));

      expect(getStatus().dataset.shown).toBe("true");

      pick("Zabudowa");

      expect(getStatus().dataset.shown).toBe("true");
    });
  });

  describe("given a compass without a result", () => {
    it("draws nothing, which would be made up", () => {
      const { horizontal } = SCENE_COMPASS;

      drawScene(null, {
        ...SCENE_COMPASS,
        horizontal: {
          ...horizontal,
          start: { ...horizontal.start, value: undefined },
        },
      });

      expect(screen.queryByTestId("scene-stage")).toBeNull();
    });
  });
});
