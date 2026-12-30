import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import type { RankedQuiz } from "@/types/admin-statistics";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminSolveRanking } from "./AdminSolveRanking";

const toRanked = (id: string, title: string, solves: number): RankedQuiz => {
  const front = createAdminQuiz({ id, title });

  return {
    project: { key: id, versions: [front], hasNewVersion: false },
    front,
    solves,
  };
};

describe("<AdminSolveRanking />", () => {
  it("lists the quizzes in their order, the first with the full bar", () => {
    renderWithI18n(
      <MemoryRouter>
        <AdminSolveRanking
          ranking={[toRanked("a", "Klimat", 40), toRanked("b", "Podatki", 10)]}
        />
      </MemoryRouter>,
    );
    const section = screen.getByRole("region", {
      name: "Najczęściej rozwiązywane",
    });
    const rows = within(section).getAllByRole("listitem");

    expect(section).toHaveTextContent("90 dni");
    expect(rows[0]).toHaveTextContent("Klimat");
    expect(rows[0].querySelector("[data-count]")).toHaveStyle({
      width: "100%",
    });
    expect(rows[1]).toHaveTextContent("Podatki");
    expect(rows[1].querySelector("[data-count]")).toHaveStyle({ width: "25%" });
  });
});
