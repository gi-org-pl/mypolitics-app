import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { QuizListEntry } from "@/types/quiz-catalogue";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { getStudyQuizEntry } from "@/utils/vitest/getStudyQuizEntry.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduSurveyPage from "./edu.youth-democracy-2027";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const QUIZ_PATH = "/quizzes/moje-poglady-obywatelskie";
const OTHER_QUIZZES = getPreparedQuizEntries();
const START_NAME = "Weź udział";

const renderPage = (
  loaderData: QuizListEntry[] | null = [...OTHER_QUIZZES, getStudyQuizEntry()],
) =>
  renderWithI18n(
    <MemoryRouter>
      <EduSurveyPage loaderData={loaderData} />
    </MemoryRouter>,
  );

describe("<EduSurveyPage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderPage();

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Demokracja Młodych 2027"]);
    });

    it("starts the survey's quiz from the band", () => {
      renderPage();

      expect(screen.getByRole("link", { name: START_NAME })).toHaveAttribute(
        "href",
        QUIZ_PATH,
      );
    });

    it("has what it studies, then the way to take part, then the data and the report", () => {
      renderPage();

      expect(
        screen
          .getAllByRole("heading", { level: 2 })
          .slice(0, 3)
          .map((heading) => heading.textContent),
      ).toEqual(["Co badamy", "Weź udział", "Dane i raport"]);
    });

    it("shows the card of the survey's quiz and of no other", () => {
      renderPage();

      expect(
        within(screen.getByRole("region", { name: "Weź udział" }))
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual([QUIZ_PATH]);
    });

    it("promises no date but the year of the report", () => {
      const { container } = renderPage();

      expect(container).not.toHaveTextContent(
        /harmonogram|kwarta[łl]|grudzień|wkrótce/i,
      );
    });

    it("ends with the funding marks", () => {
      renderPage();

      expect(
        screen.getByRole("link", {
          name: "O projekcie (otwiera się w nowej karcie)",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("while the quizzes are read", () => {
    it("holds the place of the card and can already start the quiz", () => {
      renderPage(null);

      expect(screen.getByTestId("quiz-card-skeleton")).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: START_NAME }),
      ).toBeInTheDocument();
    });
  });

  describe("given lists without the survey's quiz", () => {
    it("shows no empty section and still starts the quiz from the band", () => {
      renderPage(OTHER_QUIZZES);

      expect(
        screen.queryByRole("region", { name: "Weź udział" }),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: START_NAME }),
      ).toBeInTheDocument();
    });
  });
});
