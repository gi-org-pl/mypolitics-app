import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FundingMarks } from "./FundingMarks";

const SENTENCE =
  "Sfinansowano ze środków Narodowego Instytutu Wolności – Centrum Rozwoju Społeczeństwa Obywatelskiego w ramach Rządowego Programu Fundusz Młodzieżowy na lata 2022–2033";

describe("<FundingMarks />", () => {
  describe("from the tablet up", () => {
    it("shows the official full set with the funding sentence as its text", () => {
      renderWithI18n(<FundingMarks />);

      expect(screen.getByRole("img", { name: SENTENCE })).toHaveClass(
        "hidden",
        "md:block",
      );
    });
  });

  describe("on a phone", () => {
    it("shows the three signs at 70 px, decorative, and the sentence as text", () => {
      const { container } = renderWithI18n(<FundingMarks />);
      const signs = container.querySelectorAll("li img");

      expect(signs).toHaveLength(3);
      for (const sign of signs) {
        expect(sign).toHaveAttribute("alt", "");
        expect(sign).toHaveClass("h-17.5");
      }
      expect(screen.getByText(SENTENCE)).toHaveClass("md:hidden");
    });
  });

  describe("at any width", () => {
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
