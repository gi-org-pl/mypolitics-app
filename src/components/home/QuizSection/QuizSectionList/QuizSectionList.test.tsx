import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizSectionList } from "./QuizSectionList";

const PANEL = { id: "panel-all", labelledBy: "tab-all" };
const EMPTY_TEXT = "Nie ma jeszcze quizów tego rodzaju.";

const QUIZZES = [
  createCatalogueQuiz({ slug: "polskie-lata-90", name: "Polskie Lata 90." }),
  createCatalogueQuiz({ slug: "600-pytan", name: "600+ pytań" }),
];

const renderList = (quizzes: QuizCatalogueEntry[] = QUIZZES) =>
  renderWithI18n(
    <MemoryRouter>
      <span id={PANEL.labelledBy}>Wszystkie</span>
      <QuizSectionList panel={PANEL} quizzes={quizzes} />
    </MemoryRouter>,
  );

const getPanel = () => screen.getByRole("tabpanel", { name: "Wszystkie" });

describe("<QuizSectionList />", () => {
  describe("when it gets quizzes", () => {
    it("is the tab panel with the given id, named by its tab", () => {
      renderList();

      expect(getPanel()).toHaveAttribute("id", PANEL.id);
    });

    it("renders one card per quiz, in the given order", () => {
      renderList();

      expect(
        within(getPanel())
          .getAllByRole("heading")
          .map((heading) => heading.textContent),
      ).toEqual(["Polskie Lata 90.", "600+ pytań"]);
      expect(screen.queryByText(EMPTY_TEXT)).not.toBeInTheDocument();
    });

    it("makes each card a link to the page of its quiz", () => {
      renderList();

      expect(
        within(getPanel())
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ).toEqual(["/quizzes/polskie-lata-90", "/quizzes/600-pytan"]);
    });
  });

  describe("when the list of quizzes is empty", () => {
    it("says that there are no such quizzes yet, inside the panel", () => {
      renderList([]);

      expect(within(getPanel()).getByText(EMPTY_TEXT)).toBeInTheDocument();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });
});
