import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MapRegion } from "./MapRegion";

const WHOLE_MAP = { centre: { x: 0, y: 0 }, half: 1, scale: 1 };
const REGION = [
  { x: 0.5, y: 0 },
  { x: 0, y: 0.5 },
  { x: -0.5, y: 0 },
  { x: 0, y: -0.5 },
];

const renderRegion = (region = REGION) =>
  render(
    <svg>
      <MapRegion region={region} zoomWindow={WHOLE_MAP} />
    </svg>,
  );

describe("<MapRegion />", () => {
  it("draws one closed shape through the region, placed by the zoom window", () => {
    renderRegion();

    const region = screen.getByTestId("contributions-region");

    // x 0.5 of the whole map lies three quarters of the way across the
    // window, which starts and ends 7% in from the frame.
    expect(region.getAttribute("d")).toMatch(/^M71.5 50C.+Z$/);
    expect(region).toHaveClass("fill-gi-primary/25");
  });

  it("draws nothing for fewer than 3 points", () => {
    renderRegion(REGION.slice(0, 2));

    expect(screen.queryByTestId("contributions-region")).toBeNull();
  });
});
