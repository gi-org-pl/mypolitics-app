import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyProbeOfferPicture } from "./SurveyProbeOfferPicture";

describe("<SurveyProbeOfferPicture />", () => {
  describe("given the offer it stands in", () => {
    it("draws a crowd with a free place in the middle, hidden from assistive technology", () => {
      const { container } = renderWithI18n(<SurveyProbeOfferPicture />);
      const people = screen.getAllByTestId("avatar-renderer");
      const place = screen.getByText("Ty");
      const after = people.filter(
        (person) =>
          place.compareDocumentPosition(person) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      );

      expect(people).toHaveLength(16);
      expect(after).toHaveLength(8);
      expect(container.firstElementChild).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });
});
