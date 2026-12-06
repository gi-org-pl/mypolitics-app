import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { KindIcon } from "./KindIcon";

describe("<KindIcon />", () => {
  describe("given an icon", () => {
    it("masks the text colour with it, hidden from assistive technology", () => {
      const { container } = render(<KindIcon iconUrl="bulb.svg" />);
      const icon = container.firstElementChild as HTMLElement;

      expect(icon).toHaveAttribute("aria-hidden");
      expect(icon).toHaveClass("size-4");
      expect(icon.getAttribute("style")).toContain("bulb.svg");
    });
  });
});
