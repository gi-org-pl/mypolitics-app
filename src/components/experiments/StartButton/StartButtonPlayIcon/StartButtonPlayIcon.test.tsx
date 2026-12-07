import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StartButtonPlayIcon } from "./StartButtonPlayIcon";

describe("<StartButtonPlayIcon />", () => {
  describe("without a movement", () => {
    it("is the play triangle as a mask in the colour of the text, hidden from assistive technology", () => {
      const { container } = render(<StartButtonPlayIcon />);
      const icon = container.firstElementChild;

      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(icon).toHaveClass("bg-current", "h-4", "w-3.5");
      expect(icon?.getAttribute("style")).toContain("mask-image");
    });
  });

  describe("with the movement of a concept", () => {
    it("adds its class names", () => {
      const { container } = render(
        <StartButtonPlayIcon className="group-active:translate-x-1" />,
      );

      expect(container.firstElementChild).toHaveClass(
        "group-active:translate-x-1",
      );
    });
  });
});
