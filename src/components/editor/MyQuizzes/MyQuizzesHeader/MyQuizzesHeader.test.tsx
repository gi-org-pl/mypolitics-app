import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesHeader } from "./MyQuizzesHeader";

const render = (count?: number) =>
  renderWithI18n(
    <MemoryRouter>
      <MyQuizzesHeader count={count} />
    </MemoryRouter>,
  );

describe("<MyQuizzesHeader />", () => {
  describe("given the list", () => {
    it("is headed 'Moje quizy' with the way to a new quiz", () => {
      render(6);

      expect(
        screen.getByRole("heading", { level: 1, name: "Moje quizy" }),
      ).toBeVisible();
      expect(screen.getByRole("link", { name: "Nowy quiz" })).toHaveAttribute(
        "href",
        "/editor/new",
      );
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
