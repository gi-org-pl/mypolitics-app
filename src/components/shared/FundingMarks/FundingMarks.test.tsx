import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FUNDING_MARKS } from "@/constants/funding";
import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FundingMarks } from "./FundingMarks";

const SENTENCE =
  "Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego w ramach Rządowego Programu Fundusz Młodzieżowy na lata 2022–2033";

describe("<FundingMarks />", () => {
  describe("without a programme given", () => {
    it("shows the three signs of the youth fund and its funding sentence", () => {
      const { container } = renderWithI18n(<FundingMarks />);

      expect(
        [...container.querySelectorAll("img")].map((sign) =>
          sign.getAttribute("src"),
        ),
      ).toEqual(FUNDING_MARKS.fm.signs);
      expect(
        screen.getByText((_, element) => element?.textContent === SENTENCE),
      ).toBeInTheDocument();
    });
  });

  describe("under any programme", () => {
    it("states that the authors alone answer for the content", () => {
      renderWithI18n(<FundingMarks />);

      expect(
        screen.getByText(/wyrażają wyłącznie poglądy ich autorów/),
      ).toBeInTheDocument();
    });

    it("links the description of the task in a new tab", () => {
      renderWithI18n(<FundingMarks />);

      const link = screen.getByRole("link", {
        name: "O projekcie (otwiera się w nowej karcie)",
      });

      expect(link).toHaveAttribute("href", PATHS.generacjaInnowacjaGrants);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });
});
