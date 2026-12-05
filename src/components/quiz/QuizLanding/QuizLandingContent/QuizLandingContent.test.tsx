import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizLandingContent } from "./QuizLandingContent";

const renderContent = () =>
  renderWithI18n(
    <MemoryRouter>
      <QuizLandingContent
        survey={createSurvey({ name: "Quiz Tożsamościowy" })}
        slug="mypolitics"
        start={{ type: "survey", slug: "mypolitics" }}
      />
    </MemoryRouter>,
  );

describe("<QuizLandingContent />", () => {
  describe("given a migrated quiz", () => {
    it("names the quiz in the heading of the page", () => {
      renderContent();

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz Tożsamościowy" }),
      ).toBeInTheDocument();
    });

    it("links to the questionnaire of the quiz", () => {
      renderContent();

      for (const link of screen.getAllByRole("link", {
        name: "Rozwiąż quiz",
      })) {
        expect(link).toHaveAttribute("href", "/surveys/mypolitics");
      }
    });
  });
});
