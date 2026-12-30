import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizSort } from "@/types/admin-quizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizTableHead } from "./AdminQuizTableHead";

const renderHead = (sort: AdminQuizSort, hasCards = true) => {
  const onSortChange = vi.fn();

  renderWithI18n(
    <AdminQuizTableHead
      columns={{ hasStatus: true, hasSender: true, hasCards }}
      sort={sort}
      onSortChange={onSortChange}
    />,
  );

  return onSortChange;
};

describe("AdminQuizTableHead", () => {
  it("orders the list by the title, the solves and the date", () => {
    const onSortChange = renderHead("newest");

    fireEvent.click(screen.getByRole("button", { name: "Quiz" }));
    fireEvent.click(screen.getByRole("button", { name: "Rozwiązania" }));
    fireEvent.click(screen.getByRole("button", { name: "Dodano: Najnowsze" }));

    expect(onSortChange.mock.calls).toEqual([
      ["title"],
      ["most-solved"],
      ["oldest"],
    ]);
  });

  describe("given questions and solves that are not known", () => {
    it("has no heads for them", () => {
      renderHead("newest", false);

      expect(
        screen.queryByRole("img", { name: "Pytania" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: "Rozwiązania" }),
      ).not.toBeInTheDocument();
    });
  });
});
