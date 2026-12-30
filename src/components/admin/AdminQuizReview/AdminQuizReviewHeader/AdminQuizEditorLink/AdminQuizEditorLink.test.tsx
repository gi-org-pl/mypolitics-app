import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizEditorLink } from "./AdminQuizEditorLink";

describe("<AdminQuizEditorLink />", () => {
  describe("given a quiz of any size of screen", () => {
    it("leads to the editor's view, with a name and a tooltip", () => {
      renderWithI18n(
        <MemoryRouter>
          <AdminQuizEditorLink surveyId="s1" />
        </MemoryRouter>,
      );
      const link = screen.getByRole("link", { name: "Otwórz w edytorze" });

      expect(link).toHaveAttribute("href", "/admin/quizzes/s1/editor");
      expect(link).toHaveAttribute("title", "Otwórz w edytorze");
    });
  });
});
