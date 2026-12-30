import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesHeader } from "./MyQuizzesHeader";

const render = (count?: number) =>
  renderWithI18n(
    <MemoryRouter>
      <MyQuizzesHeader count={count} isImporting={false} onImport={vi.fn()} />
    </MemoryRouter>,
  );

describe("<MyQuizzesHeader />", () => {
  describe("given the list", () => {
    it("is headed 'Moje quizy' with the ways to a new quiz", () => {
      render(6);

      expect(
        screen.getByRole("button", { name: "Importuj z pliku" }),
      ).toBeVisible();
      expect(
        screen.getByRole("heading", { level: 1, name: "Moje quizy" }),
      ).toBeVisible();
      expect(screen.getByRole("link", { name: "Nowy quiz" })).toHaveAttribute(
        "href",
        "/editor/new",
      );
    });

    it("has the mark of a new quiz", () => {
      render(6);

      expect(
        screen
          .getByRole("link", { name: "Nowy quiz" })
          .querySelector("[data-start-create]"),
      ).toBeInTheDocument();
    });
  });

  describe.each([
    [0, "0 quizów"],
    [1, "1 quiz"],
    [3, "3 quizy"],
    [6, "6 quizów"],
    [22, "22 quizy"],
  ])("given %i quizzes", (count, text) => {
    it(`says "${text}"`, () => {
      render(count);

      expect(screen.getByText(text)).toBeVisible();
    });
  });

  describe("while the quizzes are read", () => {
    it("says no count", () => {
      render();

      expect(screen.queryByText(/^\d+ quiz/)).toBeNull();
    });
  });
});
