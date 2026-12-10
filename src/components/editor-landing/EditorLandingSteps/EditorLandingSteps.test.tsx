import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingSteps } from "./EditorLandingSteps";

const { lead } = getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers);

const renderSteps = () =>
  renderWithI18n(
    <MemoryRouter>
      <EditorLandingSteps quiz={lead} />
    </MemoryRouter>,
  );

describe("<EditorLandingSteps />", () => {
  describe("given the lead example of a page", () => {
    it("is a section named by its heading", () => {
      renderSteps();

      expect(
        screen.getByRole("region", { name: "Quiz w czterech krokach" }),
      ).toBeInTheDocument();
    });

    it("lists the four steps in their order", () => {
      const { container } = renderSteps();

      expect(
        [...container.querySelectorAll("ol > li > div:not([inert]) h3")].map(
          (heading) => heading.textContent,
        ),
      ).toEqual([
        "Opisz pomysł",
        "Popraw, co chcesz",
        "Ułóż stronę wyniku",
        "Wyślij do sprawdzenia",
      ]);
    });

    it("fills the editor's pieces with the example: its draft, a question, the modules and its card", () => {
      const { container } = renderSteps();
      const pieces = [...container.querySelectorAll("[inert]")];

      expect(pieces).toHaveLength(4);
      expect(pieces[0]).toHaveTextContent("Kim jesteś w „Lalce”?");
      expect(pieces[1]).toHaveTextContent(
        "Dla miłości warto zaryzykować wszystko, co się zbudowało.",
      );
      expect(pieces[2]).toHaveTextContent("Ranking");
      expect(
        within(pieces[3] as HTMLElement).getAllByRole("heading")[0],
      ).toHaveTextContent("Kim jesteś w „Lalce”?");
    });

    it("keeps review to a small note of the last step", () => {
      renderSteps();

      expect(
        screen.getByText(
          "Sprawdzamy, czy pytania są rzeczowe i nikogo nie obrażają. Zwykle trwa to do 3 dni.",
        ),
      ).toHaveClass("text-sm");
    });
  });
});
