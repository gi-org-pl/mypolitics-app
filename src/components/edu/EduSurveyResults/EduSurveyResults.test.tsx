import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduSurveyResults } from "./EduSurveyResults";

describe("<EduSurveyResults />", () => {
  describe("when rendered", () => {
    it("is a section named by its heading that says where the report comes out", () => {
      renderWithI18n(<EduSurveyResults />);

      expect(
        screen.getByRole("region", { name: "Dane i raport" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Ukaże się w 2027 roku na data.mypolitics.pl/),
      ).toBeInTheDocument();
    });

    it("says the report also draws on anonymous, aggregate data of the other quizzes", () => {
      renderWithI18n(<EduSurveyResults />);

      expect(
        screen.getByText(
          /anonimowych, zbiorczych danych z innych quizów myPolitics/,
        ),
      ).toBeInTheDocument();
    });

    it("links the previous study's report in a new tab", () => {
      renderWithI18n(<EduSurveyResults />);

      const link = screen.getByRole("link", { name: /Młodzi Wyborcy 2025/ });

      expect(link).toHaveAttribute(
        "href",
        "https://data.mypolitics.pl/mlodzi-wyborcy",
      );
      expect(link).toHaveAttribute("target", "_blank");
    });
  });
});
