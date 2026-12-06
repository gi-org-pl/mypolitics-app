import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithSession } from "@/utils/vitest/auth/renderWithSession";

import { AccountQuizzesRow } from "./AccountQuizzesRow";

const renderRow = (count?: number) =>
  renderWithSession(
    <MemoryRouter>
      <AccountQuizzesRow count={count} />
    </MemoryRouter>,
  );

describe("<AccountQuizzesRow />", () => {
  describe("given the count of the person's quizzes", () => {
    it.each([
      [1, "1 quiz"],
      [3, "3 quizy"],
      [5, "5 quizów"],
      [0, "0 quizów"],
    ])("says %i as %j", (count, text) => {
      renderRow(count);

      expect(screen.getByText(text)).toBeVisible();
    });
  });

  describe("given the count is not known", () => {
    it("shows no number", () => {
      renderRow();

      expect(screen.getByText("Moje quizy")).toBeVisible();
      expect(screen.queryByText(/^\d+ quiz/)).not.toBeInTheDocument();
    });
  });

  it("leads to the list of the person's quizzes", () => {
    renderRow(3);

    expect(
      screen.getByRole("link", { name: "Przejdź do moich quizów" }),
    ).toHaveAttribute("href", "/editor");
  });
});
