import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizLandingContent } from "./QuizLandingContent";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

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
    it("leaves the band with the heading of the page to the page", () => {
      renderContent();

      expect(
        screen.queryByRole("heading", { level: 1 }),
      ).not.toBeInTheDocument();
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
