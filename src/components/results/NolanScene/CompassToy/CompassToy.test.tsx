import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { NolanPosition } from "@/types/results";
import { SOURCE_COMPASS } from "@/utils/module-scene/compassSource.fixtures";
import { getModulePosition } from "@/utils/results/compass/getModulePosition";
import { toNolanChartProps } from "@/utils/results/compass/toNolanChartProps";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CompassToy } from "./CompassToy";
import type { CompassToyProps } from "./CompassToy.types";

const POSITION = getModulePosition(SOURCE_COMPASS) as NolanPosition;

const drawToy = (props: Partial<CompassToyProps> = {}) =>
  renderWithI18n(
    <CompassToy
      chart={toNolanChartProps(SOURCE_COMPASS)}
      title="Miasto kompaktowe"
      position={POSITION}
      contributions={SOURCE_COMPASS.contributions}
      walk={{
        isWalking: false,
        stepMs: 600,
        point: { x: 0, y: 0 },
        aheadIds: [],
      }}
      {...props}
    />,
  );

describe("<CompassToy />", () => {
  it("draws the way category by category, and says it", () => {
    drawToy();

    expect(
      screen.getByRole("img", {
        name: "1. Transport: wyraźnie w lewo. 2. Zabudowa: wyraźnie w górę. 3. Dzielnice: wyraźnie w lewo i wyraźnie w dół.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Ulice")).toBeInTheDocument();
    expect(screen.getByText("Zabudowa")).toBeInTheDocument();
  });

  describe("given a compass nobody knows the way of", () => {
    it("draws the place alone, and says it", () => {
      drawToy({ contributions: undefined });

      expect(
        screen.getByRole("img", { name: /Miasto kompaktowe/ }),
      ).toBeInTheDocument();
    });
  });
});
