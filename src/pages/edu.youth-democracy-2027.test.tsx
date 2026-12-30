import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduSurveyPage from "./edu.youth-democracy-2027";

const renderPage = () =>
  renderWithI18n(
    <MemoryRouter>
      <EduSurveyPage />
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

    it("has what it studies and the results", () => {
      renderPage();

      for (const name of ["Co badamy", "Wyniki"]) {
        expect(screen.getByRole("region", { name })).toBeInTheDocument();
      }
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

  describe("while the questionnaire is not published", () => {
    it("announces the survey and claims no collection of answers, no date and no draft", () => {
      renderPage();

      expect(screen.getByText(/Ankieta rusza wkrótce/)).toBeInTheDocument();
      expect(
        screen.queryByRole("region", { name: "Jak wziąć udział" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("region", { name: "Harmonogram" }),
      ).not.toBeInTheDocument();
      expect(screen.queryByText(/Zbieramy odpowiedzi/)).not.toBeInTheDocument();
      expect(screen.queryByText(/Grudzień 2026/)).not.toBeInTheDocument();
      expect(screen.queryByText(/Robocze/)).not.toBeInTheDocument();
    });

    it("offers no start", () => {
      renderPage();

      expect(
        screen.queryByRole("link", { name: /Weź udział/ }),
      ).not.toBeInTheDocument();
    });
  });

  describe("once the questionnaire is published", () => {
    it("brings back the way to take part, the timeline and the start", async () => {
      vi.resetModules();
      vi.doMock("@/constants/edu", async (importOriginal) => ({
        ...(await importOriginal<typeof import("@/constants/edu")>()),
        EDU_SURVEY: { state: "live", startPath: "/quizzes/example" },
      }));

      const { default: LivePage } = await import("./edu.youth-democracy-2027");

      renderWithI18n(
        <MemoryRouter>
          <LivePage />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("region", { name: "Jak wziąć udział" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Harmonogram" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /Weź udział/ })).toHaveAttribute(
        "href",
        "/quizzes/example",
      );

      vi.doUnmock("@/constants/edu");
    });
  });
});
