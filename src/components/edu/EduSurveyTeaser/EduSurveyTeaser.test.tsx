import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduSurveyTeaser } from "./EduSurveyTeaser";

describe("<EduSurveyTeaser />", () => {
  describe("when rendered", () => {
    it("is a section named by the survey, with the previous report and the way to its page", () => {
      renderWithI18n(
        <MemoryRouter>
          <EduSurveyTeaser surveyPath={PATHS.eduSurvey} />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("region", { name: "Demokracja Młodych 2027" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("img", { name: /Młodzi Wyborcy 2025/ }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Dowiedz się więcej" }),
      ).toHaveAttribute("href", PATHS.eduSurvey);
    });
  });
});
