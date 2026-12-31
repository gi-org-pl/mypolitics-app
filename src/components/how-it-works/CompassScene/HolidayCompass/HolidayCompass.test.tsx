import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getHolidayAxes } from "@/utils/how-it-works/getHolidayAxes";
import { getNolanPosition } from "@/utils/results/getNolanPosition";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HolidayCompass } from "./HolidayCompass";

describe("<HolidayCompass />", () => {
  describe("given the sample answers", () => {
    const { result } = createHolidayExample();
    const [horizontal, vertical] = getHolidayAxes(result);

    it("stands where a real result with these percents would", () => {
      const position = getNolanPosition(
        { start: result.mountains.value, end: result.sea.value },
        { start: result.calm.value, end: result.adventure.value },
      );

      expect(position?.x).toBeCloseTo(-0.5);
      expect(position?.y).toBeCloseTo(0.25);

      renderWithI18n(
        <HolidayCompass horizontal={horizontal} vertical={vertical} />,
      );

      expect(screen.getByText("-0.5")).toBeInTheDocument();
      expect(screen.getByText("0.25")).toBeInTheDocument();
    });

    it("names both axes", () => {
      renderWithI18n(
        <HolidayCompass horizontal={horizontal} vertical={vertical} />,
      );

      expect(screen.getByText("Góry - Morze")).toBeInTheDocument();
      expect(screen.getByText("Spokój - Przygoda")).toBeInTheDocument();
    });
  });
});
