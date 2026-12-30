import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RingPart } from "./RingPart";

const drawPart = (share: number, color?: string, count = 3) => {
  render(
    <svg>
      <title>Pierścień</title>
      <RingPart place={0} count={count} share={share} color={color} />
    </svg>,
  );

  return screen.getByTestId("ring-part-arc");
};

describe("<RingPart />", () => {
  describe("given a share of the points", () => {
    it("fills as much of its part", () => {
      expect(drawPart(0.5, "#2f9e44")).toHaveAttribute(
        "stroke-dasharray",
        "54 360",
      );
    });
  });

  describe("given a ring of many parts", () => {
    it("narrows the gaps, so a part stays longer than the gap beside it", () => {
      expect(drawPart(1, "#2f9e44", 36)).toHaveAttribute(
        "stroke-dasharray",
        "7 360",
      );
    });
  });

  describe("given a trait without a colour", () => {
    it("fills it with grey", () => {
      expect(drawPart(1)).toHaveClass("stroke-gi-dark-gray");
    });
  });
});
