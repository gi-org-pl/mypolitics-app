import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FundingSigns } from "./FundingSigns";

describe("<FundingSigns />", () => {
  describe("given the signs of a programme", () => {
    it("shows them in their order, decorative, in one row at one height", () => {
      const { signs } = FUNDING_MARKS.fm;
      const { container } = renderWithI18n(<FundingSigns signs={signs} />);
      const images = [...container.querySelectorAll("img")];

      expect(images.map((image) => image.getAttribute("src"))).toEqual(signs);
      expect(container.querySelector("ul")).not.toHaveClass("flex-wrap");
      expect(new Set(images.map((image) => image.className)).size).toBe(1);
      for (const image of images) {
        expect(image).toHaveAttribute("alt", "");
        expect(image).toHaveClass("w-auto");
      }
    });
  });
});
