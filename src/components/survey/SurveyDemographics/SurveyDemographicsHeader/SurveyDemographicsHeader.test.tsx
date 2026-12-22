import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyDemographicsHeader } from "./SurveyDemographicsHeader";

describe("<SurveyDemographicsHeader />", () => {
  describe("when rendered", () => {
    it("renders the title and the description", () => {
      renderWithI18n(<SurveyDemographicsHeader />);

      expect(
        screen.getByRole("heading", { level: 2, name: "Twoja tożsamość" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          "W tym teście otrzymasz dostosowaną pod siebie kartę tożsamości",
        ),
      ).toBeInTheDocument();
    });

    it("promises a result instead of an identity card when the quiz has no identity card", () => {
      renderWithI18n(<SurveyDemographicsHeader hasIdentityCard={false} />);

      expect(
        screen.getByText("W tym teście otrzymasz wynik dopasowany do Ciebie"),
      ).toBeInTheDocument();
      expect(screen.queryByText(/kartę tożsamości/)).not.toBeInTheDocument();
    });

    it("hides the illustration from assistive technology", () => {
      const { container } = renderWithI18n(<SurveyDemographicsHeader />);

      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(container.querySelector("img")).toHaveAttribute("alt", "");
    });

    it("never lets the title shrink below its longest word, and lets the illustration give way", () => {
      const { container } = renderWithI18n(<SurveyDemographicsHeader />);

      expect(screen.getByRole("heading", { level: 2 })).not.toHaveClass(
        "min-w-0",
      );
      expect(container.querySelector("img")).toHaveClass("min-w-0", "shrink");
      expect(container.querySelector("img")).not.toHaveClass("shrink-0");
    });

    it("separates the title from the description", () => {
      renderWithI18n(<SurveyDemographicsHeader />);

      expect(screen.getByRole("separator")).toBeInTheDocument();
    });
  });
});
