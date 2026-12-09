import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduGuidePage from "./edu.poradnik";

describe("<EduGuidePage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderWithI18n(<EduGuidePage />);

      expect(
        screen.getByRole("heading", {
          level: 1,
          name: "Poradnik myPolitics dla nauczyciela WOS i organizacji",
        }),
      ).toBeInTheDocument();
    });
  });
});
