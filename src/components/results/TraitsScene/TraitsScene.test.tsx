import { act, fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  type ResultSource,
  ResultSourceContext,
} from "@/utils/module-scene/resultSourceContext";
import { SCENE_TRAITS } from "@/utils/module-scene/sceneModules.fixtures";
import {
  OTHER_SOURCE,
  SCENE_SOURCE,
  UNANSWERED_SOURCE,
} from "@/utils/module-scene/sceneSource.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { TraitsScene } from "./TraitsScene";

const drawScene = (source: ResultSource | null) =>
  renderScene(
    <ResultSourceContext value={source}>
      <TraitsScene module={SCENE_TRAITS} />
    </ResultSourceContext>,
  );

const pick = (name: RegExp) =>
  fireEvent.click(screen.getByRole("button", { name }));

const isHeld = () =>
  screen.getByTestId("trait-label").dataset.earned === "true";

const queryAnswers = () => screen.queryByRole("region", { name: "Odpowiedzi" });

describe("<TraitsScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  describe("given the person's own result", () => {
    it("opens with a trait they have, its ring closed by their answers", () => {
      drawScene(SCENE_SOURCE);

      expect(isHeld()).toBe(true);
      expect(screen.getByRole("status")).toHaveTextContent("Masz tę cechę");
      expect(
        screen.getByRole("img", {
          name: "Rowerem przez cały rok: komplet punktów w 2 z 2 pytań",
        }),
      ).toBeInTheDocument();
      expect(
        within(queryAnswers() as HTMLElement).getByText(
          "Rowerem jeżdżę także zimą.",
        ),
      ).toBeVisible();
    });
  });

  describe("when a trait they do not have is picked", () => {
    it("shows what is short, and the answer that gives all the points", () => {
      drawScene(SCENE_SOURCE);
      pick(/^Bywalec rynku/);

      expect(isHeld()).toBe(false);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie masz tej cechy",
      );
      expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent(
        "Bez kompletu punktów",
      );
      expect(screen.getByText("Komplet daje: Zdecydowanie za")).toBeVisible();
    });
  });

  describe("given somebody else's result", () => {
    it("shows the ring and the count, and none of the answers", () => {
      drawScene(OTHER_SOURCE);

      expect(screen.getAllByTestId("ring-part")).toHaveLength(2);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Komplet jest w 2 z 2 pytań.",
      );
      expect(queryAnswers()).not.toBeInTheDocument();
      expect(
        screen.queryByText("Rowerem jeżdżę także zimą."),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a result without answers", () => {
    it("fills one ring by the score, and says why there is no more", () => {
      drawScene(UNANSWERED_SOURCE);

      expect(screen.getAllByTestId("ring-part")).toHaveLength(1);
      expect(isHeld()).toBe(true);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Ten wynik nie ma zapisanych odpowiedzi.",
      );
    });
  });

  describe("given the points still fly", () => {
    it("says the result only once the ring is full", () => {
      vi.useFakeTimers();
      stubReducedMotion(false);
      drawScene(SCENE_SOURCE);

      const getShown = () => screen.getByRole("status").dataset.shown;

      expect([isHeld(), getShown()]).toEqual([false, "false"]);

      act(() => vi.advanceTimersByTime(1000));
      expect([isHeld(), getShown()]).toEqual([true, "false"]);

      act(() => vi.advanceTimersByTime(300));
      expect([isHeld(), getShown()]).toEqual([true, "true"]);
    });
  });
});
