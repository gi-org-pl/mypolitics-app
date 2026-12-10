import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingExamples } from "./EditorLandingExamples";

const QUIZZES = [
  createCatalogueQuiz({
    slug: "lalka",
    name: "Kim jesteś w „Lalce”?",
    description: createMessage("Język polski: postać z lektury."),
    isExample: true,
  }),
  createCatalogueQuiz({
    slug: "szkola",
    name: "Nasza szkoła, nasze zasady",
    isExample: true,
  }),
];

const renderSection = () =>
  renderWithI18n(
    <MemoryRouter>
      <EditorLandingExamples heading="Pomysły na lekcję" quizzes={QUIZZES} />
    </MemoryRouter>,
  );

describe("<EditorLandingExamples />", () => {
  describe("given example quizzes", () => {
    it("is a section named by its heading", () => {
      renderSection();

      expect(
        screen.getByRole("region", { name: "Pomysły na lekcję" }),
      ).toBeInTheDocument();
    });

    it("lists a featured card of each, with its use as the line and no link", () => {
      renderSection();

      const [cards] = screen.getAllByRole("list");
      const items = [...cards.children] as HTMLElement[];

      expect(
        items.map(
          (item) => within(item).getAllByRole("heading")[0].textContent,
        ),
      ).toEqual(["Kim jesteś w „Lalce”?", "Nasza szkoła, nasze zasady"]);
      expect(
        screen.getByText("Język polski: postać z lektury."),
      ).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });
});
