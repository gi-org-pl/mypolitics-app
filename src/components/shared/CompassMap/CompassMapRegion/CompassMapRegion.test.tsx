import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FADE_IN_CLASS_NAME } from "@/constants/motion";

import { CompassMapRegion } from "./CompassMapRegion";

const at = (x: number, y: number) => ({ x, y });

const REGION = [at(0.5, 0), at(0, 0.5), at(-0.5, 0), at(0, -0.5)];

describe("<CompassMapRegion />", () => {
  describe("given 3 or more points", () => {
    it("draws one closed shape through them, stretched over the map", () => {
      const { container } = render(<CompassMapRegion region={REGION} />);
      const drawing = container.querySelector("svg");

      expect(container.querySelectorAll("path")).toHaveLength(1);
      expect(
        screen.getByTestId("nolan-chart-region").getAttribute("d"),
      ).toMatch(/^M75 50C.+Z$/);
      expect(drawing).toHaveAttribute("viewBox", "0 0 100 100");
      expect(drawing).toHaveAttribute("preserveAspectRatio", "none");
    });

    it("fills it like the halo, without an outline, and fades it in", () => {
      const { container } = render(<CompassMapRegion region={REGION} />);

      expect(container.querySelector("svg")).toHaveClass(
        "size-full",
        "fill-gi-primary/25",
        ...FADE_IN_CLASS_NAME.split(" "),
      );
      expect(container.querySelector("svg")).not.toHaveClass("stroke-2");
    });

    it("is clipped to the map and hidden from assistive technology", () => {
      const { container } = render(<CompassMapRegion region={REGION} />);

      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
      expect(container.firstElementChild).toHaveClass(
        "absolute",
        "inset-0",
        "overflow-hidden",
        "rounded-xl",
      );
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });
  });

  describe("given fewer than 3 points", () => {
    it("draws nothing", () => {
      const { container } = render(
        <CompassMapRegion region={REGION.slice(0, 2)} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
