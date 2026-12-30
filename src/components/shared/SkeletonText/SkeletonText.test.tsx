import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SkeletonText } from "./SkeletonText";

describe("<SkeletonText />", () => {
  describe("given the widths of the lines", () => {
    it("draws a line box of the text's own height for each", () => {
      const { container } = render(
        <SkeletonText tone="light" lines={["w-full", "w-3/5"]} />,
      );
      const lines = container.querySelectorAll(".h-\\[1lh\\]");

      expect(lines).toHaveLength(2);
      expect(lines[0]).toHaveClass("w-full");
      expect(lines[1]).toHaveClass("w-3/5");
    });
  });
});
