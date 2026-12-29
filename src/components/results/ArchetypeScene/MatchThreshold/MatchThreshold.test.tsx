import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MatchThreshold } from "./MatchThreshold";

describe("<MatchThreshold />", () => {
  describe("given a percent below it", () => {
    it("stands at its place, quiet", () => {
      render(<MatchThreshold from={80} label="Pełne" value={79} />);

      expect(screen.getByText("Pełne")).toHaveClass("text-gi-primary/70");
      expect(screen.getByText("Pełne").parentElement).toHaveStyle({
        left: "80%",
      });
    });
  });

  describe("given a percent that got there", () => {
    it("is lit", () => {
      render(<MatchThreshold from={80} label="Pełne" value={80} />);

      expect(screen.getByText("Pełne")).toHaveClass("text-gi-primary");
    });
  });
});
