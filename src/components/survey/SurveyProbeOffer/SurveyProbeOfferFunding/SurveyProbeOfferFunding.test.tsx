import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyProbeOfferFunding } from "./SurveyProbeOfferFunding";

describe("<SurveyProbeOfferFunding />", () => {
  describe("given the programmes that pay for the study", () => {
    it("draws the short set of each, with the funding sentence as its text", () => {
      renderWithI18n(
        <SurveyProbeOfferFunding
          funding={[FUNDING_MARKS.fm, FUNDING_MARKS.proo]}
        />,
      );

      expect(
        screen.getByRole("img", {
          name: /^Sfinansowano ze środków .* Fundusz Młodzieżowy/,
        }),
      ).toHaveAttribute("src", FUNDING_MARKS.fm.shortSet);
      expect(
        screen.getByRole("img", { name: /^Sfinansowano ze środków .* PROO$/ }),
      ).toHaveAttribute("src", FUNDING_MARKS.proo.shortSet);
    });
  });
});
