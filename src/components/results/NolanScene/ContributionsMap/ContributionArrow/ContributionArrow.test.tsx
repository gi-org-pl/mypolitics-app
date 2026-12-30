import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContributionArrow } from "./ContributionArrow";
import { getArrowShape } from "./utils/getArrowShape";
import { toPoints } from "./utils/toPoints";

const FROM = { x: 10, y: 50 };
const TO = { x: 60, y: 50 };

const renderArrow = (gap = 0, isHidden = false, isMuted = false) => {
  render(
    <svg>
      <ContributionArrow
        from={FROM}
        to={TO}
        gap={gap}
        color="#0072e9"
        isHidden={isHidden}
        isMuted={isMuted}
      />
    </svg>,
  );

  return screen.getByTestId("contributions-arrow");
};

describe("<ContributionArrow />", () => {
  it("draws the line on a white edge and the head, in the colour given", () => {
    const arrow = renderArrow();
    const [edge, line] = arrow.querySelectorAll("line");

    expect(edge).toHaveClass("stroke-white");
    expect(line).toHaveAttribute("stroke", "#0072e9");
    expect(arrow.querySelector("polygon")).toHaveAttribute("fill", "#0072e9");
  });

  it("stands at its start, whole", () => {
    expect(renderArrow()).toHaveStyle({
      transform: "translate(10px, 50px) scale(1)",
      opacity: "1",
    });
  });

  it("stops the head the gap before the arrow's end", () => {
    expect(renderArrow(5).querySelector("polygon")).toHaveAttribute(
      "points",
      toPoints(getArrowShape({ x: 0, y: 0 }, { x: 50, y: 0 }, 5).head),
    );
  });

  describe("given an arrow that is hidden", () => {
    it("goes back into its start", () => {
      expect(renderArrow(0, true)).toHaveStyle({
        transform: "translate(10px, 50px) scale(0)",
        opacity: "0",
      });
    });
  });

  describe("given an arrow beside the picked one", () => {
    it("steps back, and stays where it was", () => {
      expect(renderArrow(0, false, true)).toHaveStyle({
        transform: "translate(10px, 50px) scale(1)",
        opacity: "0.25",
      });
    });
  });
});
