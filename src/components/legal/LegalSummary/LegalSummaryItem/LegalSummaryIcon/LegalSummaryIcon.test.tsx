import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LEGAL_SUMMARY_ICON_NAMES } from "@/constants/legal";

import { LegalSummaryIcon } from "./LegalSummaryIcon";
import { LEGAL_SUMMARY_ICON_PATHS } from "./LegalSummaryIcon.constants";

describe("<LegalSummaryIcon />", () => {
  describe.each(LEGAL_SUMMARY_ICON_NAMES)("given the %s icon", (name) => {
    it("draws its outlines as an inline SVG in the colour of the text", () => {
      const { container } = render(<LegalSummaryIcon name={name} />);
      const svg = container.querySelector("svg");

      expect(svg).toHaveAttribute("stroke", "currentColor");
      expect(
        [...(svg?.querySelectorAll("path") ?? [])].map((path) =>
          path.getAttribute("d"),
        ),
      ).toEqual(LEGAL_SUMMARY_ICON_PATHS[name]);
    });

    it("is hidden from assistive technology", () => {
      const { container } = render(<LegalSummaryIcon name={name} />);

      expect(container.querySelector("svg")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });
});
