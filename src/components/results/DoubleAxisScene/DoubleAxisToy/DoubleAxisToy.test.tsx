import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { AxisScale } from "@/types/axis";
import { SCENE_AXIS } from "@/utils/module-scene/sceneModules.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { DoubleAxisToy } from "./DoubleAxisToy";

const drawToy = (axisScale?: AxisScale) =>
  renderWithI18n(
    <DoubleAxisToy
      axis={SCENE_AXIS.axis}
      marker={50}
      axisScale={axisScale}
      values={{ start: 20, end: 60 }}
      portraitRefs={{ start: null, end: null }}
    />,
  );

const getSizes = () =>
  ["start", "end"].map((side) =>
    Number(screen.getByTestId(`pole-portrait-${side}`).style.scale).toFixed(2),
  );

describe("<DoubleAxisToy />", () => {
  describe("given sides that share the bar", () => {
    it("names the one that leads, and draws both as large as their shares", () => {
      drawToy();

      expect(
        within(screen.getByTestId("orientation-chip")).getByText("Federalizm"),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("img", {
          name: "Eurosceptycyzm: 25%, Federalizm: 75%",
        }),
      ).toBeInTheDocument();
      expect(getSizes()).toEqual(["0.55", "0.85"]);
    });
  });

  describe("given sides that are read separately", () => {
    it("draws both as large as their own percents", () => {
      drawToy("separate");

      expect(
        screen.getByRole("img", {
          name: "Eurosceptycyzm: 20%, Federalizm: 60%",
        }),
      ).toBeInTheDocument();
      expect(getSizes()).toEqual(["0.52", "0.76"]);
    });
  });
});
