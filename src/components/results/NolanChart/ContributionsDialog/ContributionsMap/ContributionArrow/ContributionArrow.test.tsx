import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContributionArrow } from "./ContributionArrow";
import { getArrowShape } from "./utils/getArrowShape";
import { toPoints } from "./utils/toPoints";

const FROM = { x: 10, y: 50 };
const TO = { x: 60, y: 50 };

const renderArrow = (gap = 0) =>
  render(
    <svg>
      <ContributionArrow from={FROM} to={TO} gap={gap} color="#0072e9" />
    </svg>,
  );

describe("<ContributionArrow />", () => {
  it("draws the line on a white edge and the head, in the colour given", () => {
    renderArrow();

    const arrow = screen.getByTestId("contributions-arrow");
    const [edge, line] = arrow.querySelectorAll("line");

    expect(edge).toHaveClass("stroke-white");
    expect(line).toHaveAttribute("stroke", "#0072e9");
    expect(arrow.querySelector("polygon")).toHaveAttribute("fill", "#0072e9");
  });

  it("stops the head the gap before the arrow's end", () => {
    renderArrow(5);

    expect(
      screen.getByTestId("contributions-arrow").querySelector("polygon"),
    ).toHaveAttribute("points", toPoints(getArrowShape(FROM, TO, 5).head));
  });
});
