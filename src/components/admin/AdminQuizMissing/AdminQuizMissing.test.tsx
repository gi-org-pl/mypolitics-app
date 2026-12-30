import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizMissing } from "./AdminQuizMissing";

describe("<AdminQuizMissing />", () => {
  it("says there is no such quiz and leads back to the list", () => {
    renderWithI18n(
      <MemoryRouter>
        <AdminQuizMissing />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Nie ma takiego quizu" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Wróć do listy quizów" }),
    ).toHaveAttribute("href", "/admin/quizzes");
  });
});
