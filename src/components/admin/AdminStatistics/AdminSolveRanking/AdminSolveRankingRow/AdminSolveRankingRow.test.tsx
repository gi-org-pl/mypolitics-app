import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminSolveRankingRow } from "./AdminSolveRankingRow";

const FRONT = createAdminQuiz({ id: "s1", title: "Quiz o klimacie" });

describe("<AdminSolveRankingRow />", () => {
  it("opens the quiz and shows its solves with their part of the first one's", () => {
    renderWithI18n(
      <MemoryRouter>
        <ul>
          <AdminSolveRankingRow
            quiz={{
              project: { key: "p", versions: [FRONT], hasNewVersion: false },
              front: FRONT,
              solves: 1250,
            }}
            highest={5000}
          />
        </ul>
      </MemoryRouter>,
    );
    const row = screen.getByRole("listitem");

    expect(
      screen.getByRole("link", { name: /Quiz o klimacie/ }),
    ).toHaveAttribute("href", "/admin/quizzes/s1");
    expect(row).toHaveTextContent(/1\s?250$/);
    expect(row.querySelector("[data-count]")).toHaveStyle({ width: "25%" });
  });
});
