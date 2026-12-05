import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { HomeQuiz } from "@/types/home";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizSectionList } from "./QuizSectionList";

const PANEL = { id: "panel-all", labelledBy: "tab-all" };
const EMPTY_TEXT = "Nie ma jeszcze quizów tego rodzaju.";

const QUIZZES: HomeQuiz[] = [
  {
    id: "polskie-lata-90",
    name: createMessage("Polskie Lata 90."),
    categories: ["social"],
    tags: [],
  },
  {
    id: "600-pytan",
    name: createMessage("600+ pytań"),
    categories: ["social"],
    tags: [],
  },
];

const renderList = (quizzes: HomeQuiz[] = QUIZZES) =>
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
  });

  describe("given a quiz the app has a page for", () => {
    it("links its card to the page of that quiz", () => {
      renderList([
        ...QUIZZES,
        {
          id: "mypolitics",
          name: createMessage("myPolitics"),
          categories: [],
          tags: [],
        },
      ]);
      const [, , thirdCard] = within(getPanel()).getAllByRole("article");

      expect(
        within(thirdCard).getByRole("link", { name: "Rozpocznij quiz" }),
      ).toHaveAttribute("href", "/quizzes/mypolitics");
    });
  });

  describe("given quizzes the app has no page for yet", () => {
    it("links their cards to the addresses of the quizzes too", () => {
      renderList();

      expect(
        within(getPanel())
          .getAllByRole("link", { name: "Rozpocznij quiz" })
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
