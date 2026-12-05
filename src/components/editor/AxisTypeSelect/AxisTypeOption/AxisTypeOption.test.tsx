import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AxisTypeOption } from "./AxisTypeOption";

describe("<AxisTypeOption />", () => {
  describe("given a kind", () => {
    it("names it once for screen readers and as a tooltip for the eye", () => {
      const { container } = render(
        <AxisTypeOption name="Zwykła oś" icon="axis" />,
      );

      const [icon, , tooltip] = container.querySelectorAll("span");
      expect(screen.getAllByText("Zwykła oś")).toHaveLength(2);
      expect(screen.getAllByText("Zwykła oś")[0]).toHaveClass("sr-only");
      expect(tooltip).toHaveAttribute("aria-hidden", "true");
      expect(tooltip).toHaveClass(
        "hidden",
        "group-hover:block",
        "group-has-focus-visible:block",
      );
      expect(icon?.getAttribute("style")).toContain("mask-image");
    });
  });

  describe("given an icon the map does not have", () => {
    it("still names the kind", () => {
      render(<AxisTypeOption name="Inna" icon="unknown" />);

      expect(screen.getAllByText("Inna")[0]).toHaveClass("sr-only");
    });
  });
});
