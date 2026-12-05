import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ResultsSkeletonHeader } from "./ResultsSkeletonHeader";

describe("<ResultsSkeletonHeader />", () => {
  it("draws the grey band with the ring and two lines, over the row of two tabs", () => {
    render(<ResultsSkeletonHeader />);

    const [band, tabs] = Array.from(
      screen.getByTestId("results-skeleton-header").children,
    );

    expect(band).toHaveClass("bg-gi-ash");
    expect(band.firstElementChild).toHaveClass("size-[65px]", "rounded-full");
    expect(band.children[1].children).toHaveLength(2);
    expect(tabs).toHaveClass("grid-cols-2", "border-t");
    expect(tabs.children).toHaveLength(2);
    expect(tabs.firstElementChild).toHaveClass("bg-gi-ash");
  });
});
