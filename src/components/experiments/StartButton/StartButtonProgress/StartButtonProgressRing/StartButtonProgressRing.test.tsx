import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonProgressRing } from "./StartButtonProgressRing";

describe("<StartButtonProgressRing />", () => {
  describe("when drawn", () => {
    it("is a ring of six arcs in the quiz colours, a sixth of a turn apart, lit one after another", () => {
      const { container } = render(<StartButtonProgressRing />);
      const ring = container.querySelector("svg");
      const arcs = container.querySelectorAll("circle");

      expect(ring).toHaveAttribute("aria-hidden", "true");
      expect(ring).toHaveClass("size-17", "group-active:rotate-60");
      expect(arcs).toHaveLength(6);
      expect(arcs[0]).toHaveClass("stroke-mp-red", "group-hover:delay-0");
      expect(arcs[0]).toHaveAttribute("transform", "rotate(-83 34 34)");
      expect(arcs[5]).toHaveClass(
        "stroke-mp-turquoise",
        "group-hover:delay-250",
      );
      expect(arcs[5]).toHaveAttribute("transform", "rotate(217 34 34)");
    });
  });
});
