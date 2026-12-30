import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import {
  OTHER_RANKING_SOURCE,
  RANKING_SOURCE,
  UNANSWERED_RANKING_SOURCE,
} from "@/utils/module-scene/rankingSource.fixtures";
import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import {
  SCENE_CATEGORY_RANKING,
  SCENE_RANKING,
} from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HorizontalBarScene } from "./HorizontalBarScene";

const drawScene = (
  source: ResultSource | null,
  module: ResolvedModuleOf<"horizontal_bar"> = SCENE_RANKING,
) =>
  renderScene(
    <ResultSourceContext value={source}>
      <HorizontalBarScene module={module} />
    </ResultSourceContext>,
  );

const pick = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getBars = () =>
  screen
    .getAllByRole("img", { name: /: \d+%$/ })
    .map((bar) => bar.getAttribute("aria-label"));

const getTitles = () =>
  screen
    .queryAllByRole("heading", { level: 3 })
    .map(({ textContent }) => textContent);

const getStatus = () => screen.getByRole("status");

const OWN_BARS = [
  "Rowerzyści: 71%",
  "Piesi: 64%",
  "Pasażerowie: 52%",
  "Kierowcy: 38%",
];

describe("<HorizontalBarScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the person's own ranking", () => {
    it("explains the first result by its place, its percent and the answers behind it", () => {
      drawScene(RANKING_SOURCE);

      expect(getBars()).toEqual(OWN_BARS);
      expect(getStatus()).toHaveTextContent("1. miejsce: Rowerzyści");
      expect(getStatus()).toHaveTextContent(
        "Twoje odpowiedzi dały 71% możliwych punktów.",
      );
      expect(getTitles()).toEqual([
        "Z punktami 3 odpowiedzi",
        "Bez punktów 1 odpowiedź",
      ]);
    });
  });

  describe("when a result below the first rows is picked", () => {
    it("brings its row and explains it", () => {
      drawScene(RANKING_SOURCE);
      pick("Turyści");

      expect(getBars()).toEqual([...OWN_BARS.slice(0, 3), "Turyści: 22%"]);
      expect(getStatus()).toHaveTextContent("5. miejsce: Turyści");
      expect(getTitles()[0]).toBe("Z punktami 1 odpowiedź");
    });

    it("sets it apart from the rows above, as a place between them is left out", () => {
      drawScene(RANKING_SOURCE);

      const getApart = () => document.querySelector("ol[data-apart=true]");

      pick("Kierowcy");
      expect(getApart()).toBeNull();

      pick("Turyści");
      expect(getApart()).toContainElement(
        screen.getByRole("img", { name: "Turyści: 22%" }),
      );
    });
  });

  describe("given a result whose answers are not shown", () => {
    it.each([
      ["somebody else's", OTHER_RANKING_SOURCE],
      ["saved without answers", UNANSWERED_RANKING_SOURCE],
      ["an example", null],
    ])("explains the places, and lists no answer: %s", (_, source) => {
      drawScene(source);
      pick("Piesi");

      expect(getStatus()).toHaveTextContent("2. miejsce: Piesi");
      expect(getStatus()).toHaveTextContent(
        "Odpowiedzi dały 64% możliwych punktów.",
      );
      expect(getTitles()).toEqual([]);
    });
  });

  describe("given a ranking by categories", () => {
    it("explains the first one, by the answers of that category alone", () => {
      drawScene(RANKING_SOURCE, {
        ...SCENE_CATEGORY_RANKING,
        categories: [
          {
            id: "greenery",
            name: "Zieleń",
            entries: SCENE_RANKING.entries.map((entry) =>
              entry.orientation.name === "Piesi"
                ? { ...entry, value: 100 }
                : { ...entry, value: 0 },
            ),
          },
        ],
      });

      expect(screen.getByText("Zieleń")).toBeInTheDocument();
      expect(getStatus()).toHaveTextContent(
        "Tu liczą się tylko pytania z kategorii „Zieleń”.",
      );
      expect(getTitles()).toEqual(["Z punktami 4 odpowiedzi"]);
    });
  });

  describe("given a result with no name", () => {
    it("calls it by the neutral name everywhere", () => {
      const [entry] = SCENE_RANKING.entries;

      drawScene(null, {
        ...SCENE_RANKING,
        entries: [
          { ...entry, orientation: { ...entry.orientation, name: "  " } },
        ],
      });

      expect(getBars()).toEqual(["Wynik: 38%"]);
      expect(getStatus()).toHaveTextContent("1. miejsce: Wynik");
    });
  });

  describe("given one result alone", () => {
    it("has nothing to pick from", () => {
      drawScene(null, {
        ...SCENE_RANKING,
        entries: SCENE_RANKING.entries.slice(0, 1),
      });

      expect(screen.queryByRole("button", { name: "Kierowcy" })).toBeNull();
    });
  });

  describe("given the points still fly", () => {
    it("fills the bars once, and says the place once they are full", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      drawScene(RANKING_SOURCE);

      expect(getBars()[0]).toBe("Rowerzyści: 0%");
      expect(getStatus().dataset.shown).toBe("false");

      act(() => vi.advanceTimersByTime(5000));

      expect(getBars()).toEqual(OWN_BARS);
      expect(getStatus().dataset.shown).toBe("true");

      pick("Piesi");

      expect(getBars()).toEqual(OWN_BARS);
      expect(getStatus().dataset.shown).toBe("true");
    });
  });
});
