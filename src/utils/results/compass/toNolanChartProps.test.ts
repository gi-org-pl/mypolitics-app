import { describe, expect, it } from "vitest";

import { DEFAULT_COMPASS_QUADRANTS } from "@/constants/results";
import { findModule } from "@/utils/result-modules/resolvedModules.fixtures";
import { toNolanChartProps } from "./toNolanChartProps";

describe("toNolanChartProps()", () => {
  describe("given a resolved Nolan chart", () => {
    const module = findModule("nolan_chart");
    const props = toNolanChartProps({
      ...module,
      labels: {
        centre: "Centrum",
        horizontalEndModerate: "Prawicowy gospodarczo",
        verticalStartExtreme: "Skrajnie postępowy",
        bottomLeftModerate: "Lewica wolnościowa",
      },
      colors: { topLeft: "#ff0000" },
    });

    it("hands over the two axes with their names and entries", () => {
      expect(props.horizontal.name).toBe("gospodarczo");
      expect(props.horizontal.start.entry).toBe(module.horizontal.start);
      expect(props.horizontal.end.entry).toBe(module.horizontal.end);
      expect(props.vertical.name).toBe("światopoglądowo");
      expect(props.vertical.start.entry).toBe(module.vertical.start);
      expect(props.vertical.end.entry).toBe(module.vertical.end);
    });

    it("puts the labels into the names of the poles, by axis", () => {
      expect(props.horizontal.end.names?.moderate).toBe(
        "Prawicowy gospodarczo",
      );
      expect(props.horizontal.start.names?.extreme).toBeUndefined();
      expect(props.vertical.start.names?.extreme).toBe("Skrajnie postępowy");
    });

    it("puts the labels and the colours into the four corners, by corner", () => {
      expect(Object.keys(props.quadrants)).toEqual([
        "topLeft",
        "topRight",
        "bottomLeft",
        "bottomRight",
      ]);
      expect(props.quadrants.topLeft.color).toBe("#ff0000");
      expect(props.quadrants.topRight.color).toBe(
        DEFAULT_COMPASS_QUADRANTS.topRight.color,
      );
      expect(props.quadrants.bottomLeft.names?.moderate).toBe(
        "Lewica wolnościowa",
      );
    });

    it("names the middle of the map", () => {
      expect(props.centreName).toBe("Centrum");
    });
  });

  describe("given a record with no label and no colour", () => {
    it("leaves every name to the map, and draws the corners in the default colours", () => {
      const props = toNolanChartProps({
        ...findModule("nolan_chart"),
        labels: {},
        colors: {},
      });

      expect(props.centreName).toBeUndefined();
      expect(props.quadrants.bottomRight).toEqual({
        color: DEFAULT_COMPASS_QUADRANTS.bottomRight.color,
        names: {
          moderate: undefined,
          extreme: undefined,
          moderateShort: undefined,
          extremeShort: undefined,
        },
      });
    });
  });

  describe("given a module with how the answers built the position", () => {
    it("hands it over", () => {
      const module = findModule("nolan_chart");
      const contributions = {
        arrows: [],
        window: { centre: { x: 0, y: 0 }, half: 1, scale: 1 },
        position: { x: 0, y: 0 },
        horizontal: { answers: [], tiedCount: 0 },
        vertical: { answers: [], tiedCount: 0 },
      };

      expect(
        toNolanChartProps({ ...module, contributions }).contributions,
      ).toBe(contributions);
    });
  });

  describe("given a module without it", () => {
    it("hands over nothing about it", () => {
      const { contributions: _, ...module } = findModule("nolan_chart");

      expect(toNolanChartProps(module)).not.toHaveProperty("contributions");
    });
  });

  describe("given a module its author describes", () => {
    it("hands over the words", () => {
      expect(
        toNolanChartProps({
          ...findModule("nolan_chart"),
          description: " Dwie osie miasta. ",
        }).note,
      ).toBe("Dwie osie miasta.");
    });
  });

  describe("given a resolved Nolan chart with a region", () => {
    it("hands the region to the map", () => {
      const region = [
        { x: 0.2, y: 0.1 },
        { x: 0.1, y: 0.3 },
        { x: -0.1, y: 0.1 },
      ];

      expect(
        toNolanChartProps({ ...findModule("nolan_chart"), region }).region,
      ).toEqual(region);
    });
  });

  describe("given a resolved Nolan chart without a region", () => {
    it("hands none, so the map draws the halo", () => {
      expect(toNolanChartProps(findModule("nolan_chart"))).not.toHaveProperty(
        "region",
      );
    });
  });
});
