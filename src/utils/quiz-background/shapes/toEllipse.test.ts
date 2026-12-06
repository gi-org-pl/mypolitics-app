import { describe, expect, it } from "vitest";

import { toEllipse } from "./toEllipse";

describe("toEllipse()", () => {
  describe("given an ellipse turned by an angle", () => {
    it("returns an ellipse element turned about its own centre", () => {
      expect(
        toEllipse(
          { x: 100.04, y: 50, rx: 80, ry: 40, rotation: -16 },
          { stroke: "#aabbcc", width: 3 },
        ),
      ).toEqual({
        element: "ellipse",
        attributes: {
          cx: 100,
          cy: 50,
          rx: 80,
          ry: 40,
          transform: "rotate(-16 100 50)",
          fill: "none",
          stroke: "#aabbcc",
          strokeWidth: 3,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
        color: "#aabbcc",
      });
    });
  });
});
