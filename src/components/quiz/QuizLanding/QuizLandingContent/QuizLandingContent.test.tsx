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

const renderContent = (tags: string[] = []) =>
  renderWithI18n(
    <MemoryRouter>
      <QuizLandingContent
        survey={createSurvey({ name: "Quiz Tożsamościowy", tags })}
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

  describe("given a quiz a programme paid for", () => {
    it("ends with the marking of that programme", () => {
      renderContent(["funding-fm"]);

      const marking = screen.getByText(/Fundusz Młodzieżowy na lata/);
      const lastStart = screen
        .getAllByRole("link", { name: "Rozwiąż quiz" })
        .at(-1);

      expect(lastStart?.compareDocumentPosition(marking)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });
  });

  describe("given a quiz two programmes paid for", () => {
    it("shows the marking of each", () => {
      renderContent(["funding-fm", "funding-proo"]);

      expect(screen.getAllByText(/^Sfinansowano/)).toHaveLength(2);
    });
  });

  describe("given a quiz without a funding tag", () => {
    it("shows no marking", () => {
      renderContent();

      expect(screen.queryByText(/^Sfinansowano/)).not.toBeInTheDocument();
    });
  });
});
