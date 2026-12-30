import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SkeletonChips } from "./SkeletonChips";

describe("<SkeletonChips />", () => {
  describe("given the widths of the chips", () => {
    it("draws a chip for each in the layout of the real list", () => {
      const { container } = render(
        <SkeletonChips
          tone="dark"
          widths={["w-17", "w-26"]}
          className="flex gap-2"
        />,
      );
      const list = container.firstElementChild;

      expect(list).toHaveClass("flex", "gap-2");
      expect(list?.children).toHaveLength(2);
      expect(list?.children[0]).toHaveClass("h-10", "rounded-full", "w-17");
      expect(list?.children[1]).toHaveClass("w-26");
    });
  });
});
