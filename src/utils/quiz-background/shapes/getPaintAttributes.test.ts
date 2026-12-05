import { describe, expect, it } from "vitest";

import { getPaintAttributes } from "./getPaintAttributes";

describe("getPaintAttributes()", () => {
  describe("given a fill", () => {
    it("fills the shape with the colour", () => {
      expect(getPaintAttributes({ fill: "#112233" })).toEqual({
        attributes: { fill: "#112233" },
        color: "#112233",
      });
    });

    it("adds the outline that cuts it out of its neighbours", () => {
      expect(
        getPaintAttributes({
          fill: "#112233",
          outline: { color: "#003642", width: 12.34 },
        }),
      ).toEqual({
        attributes: { fill: "#112233", stroke: "#003642", strokeWidth: 12.3 },
        color: "#112233",
      });
    });
  });

  describe("given a line", () => {
    it("draws it with round ends and joins, without a fill", () => {
      expect(getPaintAttributes({ stroke: "#445566", width: 8.04 })).toEqual({
        attributes: {
          fill: "none",
          stroke: "#445566",
          strokeWidth: 8,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
        color: "#445566",
      });
    });

    it("keeps its dashes", () => {
      expect(
        getPaintAttributes({ stroke: "#445566", width: 8, dashArray: "0 20" })
          .attributes.strokeDasharray,
      ).toBe("0 20");
    });
  });
});
