import { fireEvent, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SCENE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { DoubleAxisScene } from "./DoubleAxisScene";

const answer = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));

const getSize = (side: string) =>
  Number(screen.getByTestId(`pole-portrait-${side}`).style.scale);

const expectPercents = (...percents: string[]) => {
  for (const percent of percents)
    expect(
      within(screen.getByTestId("scene-stage")).getByText(percent),
    ).toBeInTheDocument();
};

describe("<DoubleAxisScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the person's own axis", () => {
    it("shows both sides as large as their percents, and the rule", () => {
      renderScene(<DoubleAxisScene module={SCENE_AXIS} />);

      expectPercents("38%", "69%");
      expect(getSize("end")).toBeGreaterThan(getSize("start"));
      expect(screen.getByRole("status")).toHaveTextContent(
        "Każda odpowiedź daje punkty jednej ze stron.",
      );
    });
  });

  describe("when a statement is answered in favour", () => {
    it("adds to its side alone, makes it grow and asks for the other side", () => {
      renderScene(<DoubleAxisScene module={SCENE_AXIS} />);

      const size = getSize("start");
      answer("Zdecydowanie za");

      expectPercents("59%", "69%");
      expect(getSize("start")).toBeGreaterThan(size);
      expect(screen.getByRole("status")).toHaveTextContent(
        "+2 punkty dla strony „Eurosceptycyzm”.",
      );
      expect(
        screen
          .getByText("Bliżej mi do strony „Federalizm”.")
          .closest(".invisible"),
      ).toBeNull();
      expect(screen.getByTestId("point-throw").children).toHaveLength(2);
    });

    it("explains why both percents are high once they are", () => {
      renderScene(<DoubleAxisScene module={SCENE_AXIS} />);

      for (let count = 0; count < 3; count += 1) answer("Zdecydowanie za");

      expectPercents("69%", "79%");
      expect(screen.getByRole("status")).toHaveTextContent(
        "Każda strona liczy się osobno, więc obie mogą mieć wysoki wynik.",
      );
    });
  });

  describe("when a statement is answered against", () => {
    it("gives no point, and takes from its percent", () => {
      renderScene(<DoubleAxisScene module={SCENE_AXIS} />);

      answer("Zdecydowanie przeciw");

      expectPercents("25%", "69%");
      expect(screen.getByRole("status")).toHaveTextContent(
        "Tym razem bez punktów dla strony „Eurosceptycyzm”.",
      );
      expect(screen.getByTestId("point-throw")).toBeEmptyDOMElement();
    });
  });

  describe("when the way back is taken", () => {
    it("shows the result again", () => {
      const { goBack } = renderScene(<DoubleAxisScene module={SCENE_AXIS} />);

      answer("Zdecydowanie za");
      goBack();

      expectPercents("38%", "69%");
    });
  });

  describe("given an axis without a result and without names", () => {
    it("starts in the middle and calls the sides by their places", () => {
      const { axis } = SCENE_AXIS;
      const strip = (side: typeof axis.start) => ({
        orientation: { ...side.orientation, name: "" },
        value: undefined,
      });

      renderScene(
        <DoubleAxisScene
          module={{
            ...SCENE_AXIS,
            axis: { ...axis, start: strip(axis.start), end: strip(axis.end) },
          }}
        />,
      );

      expect(getSize("start")).toBe(getSize("end"));
      expect(
        screen.getByText("Bliżej mi do strony „Lewa strona”."),
      ).toBeInTheDocument();
    });
  });
});
