import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HeaderSubBrand } from "./HeaderSubBrand";

describe("<HeaderSubBrand />", () => {
  describe("when rendered", () => {
    it("draws the dash and the wordmark, hidden from assistive technology", () => {
      const { container } = render(<HeaderSubBrand />);
      const lockup = container.firstElementChild;
      const wordmark = container.querySelector("img");

      expect(lockup).toHaveAttribute("aria-hidden", "true");
      expect(wordmark).toHaveAttribute("alt", "");
      expect(wordmark).toHaveClass("h-6");
    });
  });
});
