import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonContinueIcon } from "./StartButtonContinueIcon";

describe("<StartButtonContinueIcon />", () => {
  describe("given a size and a place", () => {
    it("is the continue icon as a mask in the colour of the text, hidden from assistive technology", () => {
      const { container } = render(
        <StartButtonContinueIcon className="ml-0.5 h-4 w-3.5" />,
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
      expect(icon?.getAttribute("style")).toContain("forward");
    });
  });
});
