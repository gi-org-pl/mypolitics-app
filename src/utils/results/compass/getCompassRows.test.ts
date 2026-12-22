import { describe, expect, it } from "vitest";

import type { ShortResults } from "@/types/short-results";
import { fullShortResults } from "@/utils/short-results/shortResults.fixtures";

import { getCompassRows } from "./getCompassRows";
import { getModulePosition } from "./getModulePosition";
import { getQuadrantColor } from "./getQuadrantColor";
import { toNolanChartProps } from "./toNolanChartProps";

const compass = fullShortResults.position as NonNullable<
  ShortResults["position"]
>;
const chart = toNolanChartProps(compass);

describe("getCompassRows()", () => {
  describe("given a position", () => {
    const position = getModulePosition(compass);
    const [horizontal, vertical] = getCompassRows(chart, position);

    it("names the two axes, across first, and where the taker is on them", () => {
      expect(horizontal).toMatchObject({
        direction: "horizontal",
        name: "Gospodarczo",
        leadName: "Umiarkowana lewica",
      });
      expect(vertical.name).toBe("Światopoglądowo");
    });

    it("draws the side the taker leans to in the colour of their quadrant", () => {
      expect(horizontal.start.orientation.color).toBe(
        getQuadrantColor(chart.quadrants, position),
      );
      expect(horizontal.end.orientation.color).not.toBe(
        horizontal.start.orientation.color,
      );
      expect([horizontal.start.value, horizontal.end.value]).toEqual([68, 32]);
    });

    it("draws an arrow of its own at each end", () => {
      const images = [horizontal, vertical].flatMap(({ start, end }) => [
        start.orientation.imageUrl,
        end.orientation.imageUrl,
      ]);

      expect(new Set(images).size).toBe(4);
    });
  });

  describe("given no position", () => {
    it("names the axes alone", () => {
      expect(
        getCompassRows(chart, null).map(({ name, leadName }) => [
          name,
          leadName,
        ]),
      ).toEqual([
        ["Gospodarczo", ""],
        ["Światopoglądowo", ""],
      ]);
    });
  });
});
