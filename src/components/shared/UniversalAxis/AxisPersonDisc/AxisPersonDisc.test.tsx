import { render, screen } from "@testing-library/react";
import type { CSSProperties } from "react";
import { describe, expect, it } from "vitest";

import { AxisPersonDisc } from "./AxisPersonDisc";

const getDisc = () => screen.getByTestId("disc");

describe("<AxisPersonDisc />", () => {
  describe("given a tint", () => {
    it("draws the person glyph on it", () => {
      render(<AxisPersonDisc color="#38bdf8" testId="disc" />);

      expect(getDisc()).toHaveStyle({ "--axis-color": "#38bdf8" });
      expect(getDisc()).toHaveClass("bg-(--axis-color)", "text-gi-primary");
      expect(getDisc().querySelector("span")).toHaveClass("size-2.5");
    });
  });

  describe("given no tint, or one that is not a colour", () => {
    it("draws the grey disc of a bar", () => {
      const { rerender } = render(<AxisPersonDisc testId="disc" />);

      expect(getDisc()).toHaveClass("bg-gi-dark-gray");

      rerender(<AxisPersonDisc color="url(x)" testId="disc" />);

      expect(getDisc()).toHaveClass("bg-gi-dark-gray");
      expect(getDisc().style.getPropertyValue("--axis-color")).toBe("");
    });
  });

  describe("given a place on the bar", () => {
    it("keeps it beside the tint", () => {
      render(
        <AxisPersonDisc
          color="#38bdf8"
          testId="disc"
          style={{ "--axis-position": "30%" } as CSSProperties}
        />,
      );

      expect(getDisc()).toHaveStyle({
        "--axis-position": "30%",
        "--axis-color": "#38bdf8",
      });
    });
  });
});
