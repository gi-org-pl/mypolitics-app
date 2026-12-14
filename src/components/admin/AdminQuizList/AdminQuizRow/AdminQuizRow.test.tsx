import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizRow } from "./AdminQuizRow";

describe("<AdminQuizRow />", () => {
  it("links the title and the status to the review of the quiz", () => {
    renderWithI18n(
      <MemoryRouter>
        <ul>
          <AdminQuizRow
            survey={{
              id: "a b",
              title: "Quiz o klimacie",
              status: "READY_FOR_REVIEW",
            }}
          />
        </ul>
      </MemoryRouter>,
    );

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/admin/quizzes/a%20b");
    expect(link).toHaveTextContent("Quiz o klimacie");
    expect(link).toHaveTextContent("Czeka na sprawdzenie");
  });

  it("shows the quiz's special tags beside its status, not its topics", () => {
    renderWithI18n(
      <MemoryRouter>
        <ul>
          <AdminQuizRow
            survey={{
              id: "q1",
              title: "Quiz Tożsamościowy",
              status: "PUBLISHED",
              tags: ["politics", "listing", "hero"],
            }}
          />
        </ul>
      </MemoryRouter>,
    );

    const link = screen.getByRole("link");
    expect(link).toHaveTextContent("Główny quiz");
    expect(link).toHaveTextContent("Na liście");
    expect(link).not.toHaveTextContent("Wyróżnione");
    expect(link).not.toHaveTextContent("Polityka");
  });
});
