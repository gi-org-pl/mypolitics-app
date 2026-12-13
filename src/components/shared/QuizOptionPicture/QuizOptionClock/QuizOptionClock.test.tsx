import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizOptionClock } from "./QuizOptionClock";

describe("<QuizOptionClock />", () => {
  describe("given a time and a colour", () => {
    it("draws a disc of the colour with the share of the hour filled", () => {
      const { container } = render(
        <QuizOptionClock minutes={15} color="#0092B8" />,
      );
      const svg = container.querySelector("svg");

      expect(svg?.getAttribute("style")).toContain("--clock-color: #0092B8");
      expect(container.querySelector("path:last-of-type")).toHaveAttribute(
        "d",
        "M16 16L16 7A9 9 0 0 1 25 16Z",
      );
    });
  });

  describe("given a colour that is not one", () => {
    it("draws the grey disc", () => {
      const { container } = render(
        <QuizOptionClock minutes={10} color="url(x)" />,
      );

      expect(container.querySelector("svg")).toHaveClass("text-gi-dark-gray");
    });
  });
});
