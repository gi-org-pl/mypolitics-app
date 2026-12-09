import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduSurveyPage from "./edu.demokracja-mlodych-2027";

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

    it("has what it studies, how to take part, the timeline and the results", () => {
      renderPage();

      for (const name of [
        "Co badamy",
        "Jak wziąć udział",
        "Harmonogram",
        "Wyniki",
      ]) {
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
    it("offers no start", () => {
      renderPage();

      expect(
        screen.queryByRole("link", { name: /Weź udział/ }),
      ).not.toBeInTheDocument();
    });
  });
});
