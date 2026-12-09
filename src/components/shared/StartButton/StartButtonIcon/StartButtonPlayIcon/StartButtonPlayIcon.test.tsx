import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonPlayIcon } from "./StartButtonPlayIcon";

describe("<StartButtonPlayIcon />", () => {
  describe("given a size and a place", () => {
    it("is the play triangle as a mask in the colour of the text, hidden from assistive technology", () => {
      const { container } = render(
        <StartButtonPlayIcon className="ml-0.5 h-4 w-3.5" />,
      );
      const icon = container.firstElementChild;

      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(icon).toHaveClass(
        "bg-current",
        "forced-colors:bg-[color:LinkText]",
        "mask-contain",
        "ml-0.5",
        "h-4",
        "w-3.5",
      );
      expect(icon?.getAttribute("style")).toContain("mask-image");
    });
  });
});
