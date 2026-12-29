import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  SCENE_CATEGORY_RANKING,
  SCENE_RANKING,
} from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HorizontalBarScene } from "./HorizontalBarScene";

const answer = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getBars = () =>
  screen
    .getAllByRole("listitem")
    .map((row) => row.querySelector("[role=img]")?.getAttribute("aria-label"));

const OWN_BARS = [
  "Rowerzyści: 71%",
  "Piesi: 64%",
  "Pasażerowie: 52%",
  "Kierowcy: 38%",
];

describe("<HorizontalBarScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the person's own ranking", () => {
    it("shows its first results as the card does", () => {
      renderScene(<HorizontalBarScene module={SCENE_RANKING} />);

      expect(getBars()).toEqual(OWN_BARS);
    });
  });

  describe("when one answer speaks for two results", () => {
    it("moves both, and the rows change places", () => {
      renderScene(<HorizontalBarScene module={SCENE_RANKING} />);

      answer("Zdecydowanie za");

      expect(getBars()).toEqual([
        "Piesi: 76%",
        "Pasażerowie: 68%",
        "Rowerzyści: 47%",
        "Kierowcy: 25%",
      ]);
      expect(screen.getByRole("status")).toHaveTextContent(
        "„Piesi” wychodzi na prowadzenie.",
      );
    });

    it("puts everyone back on the way back", () => {
      const { goBack } = renderScene(
        <HorizontalBarScene module={SCENE_RANKING} />,
      );

      answer("Częściowo przeciw");
      expect(getBars()).not.toEqual(OWN_BARS);
      goBack();

      expect(getBars()).toEqual(OWN_BARS);
    });
  });

  describe("given a ranking by categories", () => {
    it("races one of them, under its name", () => {
      renderScene(<HorizontalBarScene module={SCENE_CATEGORY_RANKING} />);

      expect(screen.getByText("Transport")).toBeInTheDocument();
      expect(getBars()).toHaveLength(3);
    });
  });

  describe("given a result with no name, or a blank one", () => {
    it.each([
      ["none", undefined],
      ["only spaces", "  "],
    ])(
      "calls it by the neutral name in its row and in what is said: %s",
      (_, name) => {
        renderScene(
          <HorizontalBarScene
            module={{
              ...SCENE_RANKING,
              entries: SCENE_RANKING.entries.map((entry) =>
                entry.orientation.name === "Piesi"
                  ? { ...entry, orientation: { ...entry.orientation, name } }
                  : entry,
              ),
            }}
          />,
        );

        expect(screen.getAllByRole("listitem")[1]).toHaveTextContent("Wynik");
        expect(getBars()[1]).toBe("Wynik: 64%");

        answer("Zdecydowanie za");

        expect(screen.getByRole("status")).toHaveTextContent(
          "„Wynik” wychodzi na prowadzenie.",
        );
      },
    );
  });

  describe("given results without a value", () => {
    it("races the others, and makes no percent up", () => {
      renderScene(
        <HorizontalBarScene
          module={{
            ...SCENE_RANKING,
            entries: SCENE_RANKING.entries.map((entry, index) =>
              index === 1 ? { ...entry, value: undefined } : entry,
            ),
          }}
        />,
      );

      expect(getBars()).toEqual([
        "Piesi: 64%",
        "Pasażerowie: 52%",
        "Kierowcy: 38%",
        "Turyści: 22%",
      ]);
    });
  });
});
