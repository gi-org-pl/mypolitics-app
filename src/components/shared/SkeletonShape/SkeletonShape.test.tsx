import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SkeletonShape } from "./SkeletonShape";

describe("<SkeletonShape />", () => {
  describe("given a tone", () => {
    it.each([
      ["light", "bg-gi-dark-ash"],
      ["dark", "bg-white/18"],
    ] as const)("on a %s ground, is filled with %s", (tone, fill) => {
      const { container } = render(
        <SkeletonShape tone={tone} className="size-12 rounded-full" />,
      );

      expect(container.firstElementChild).toHaveClass(fill, "size-12");
    });
  });
});
