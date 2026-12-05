import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QUADRANT_OPACITY } from "../ContributionsMap.constants";
import { MapQuadrant } from "./MapQuadrant";

const renderQuadrant = (corner: { x: number; y: number }) =>
  render(
    <svg>
      <MapQuadrant origin={{ x: 40, y: 60 }} corner={corner} color="#ff0000" />
    </svg>,
  );

describe("<MapQuadrant />", () => {
  it("spans from the centre to a corner up and to the left", () => {
    renderQuadrant({ x: -1000, y: -1000 });

    const quadrant = screen.getByTestId("contributions-quadrant");

    expect(quadrant).toHaveAttribute("x", "-1000");
    expect(quadrant).toHaveAttribute("y", "-1000");
    expect(quadrant).toHaveAttribute("width", "1040");
    expect(quadrant).toHaveAttribute("height", "1060");
  });

  it("spans from the centre to a corner down and to the right", () => {
    renderQuadrant({ x: 1000, y: 1000 });

    const quadrant = screen.getByTestId("contributions-quadrant");

    expect(quadrant).toHaveAttribute("x", "40");
    expect(quadrant).toHaveAttribute("y", "60");
    expect(quadrant).toHaveAttribute("width", "960");
    expect(quadrant).toHaveAttribute("height", "940");
  });

  it("is tinted in the colour given", () => {
    renderQuadrant({ x: 1000, y: 1000 });

    const quadrant = screen.getByTestId("contributions-quadrant");

    expect(quadrant).toHaveAttribute("fill", "#ff0000");
    expect(quadrant).toHaveAttribute("fill-opacity", String(QUADRANT_OPACITY));
  });
});
