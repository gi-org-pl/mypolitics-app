import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import type { AdminQuizFilters, AdminQuizProject } from "@/types/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "@/utils/admin/quiz-list/quiz-project/groupAdminQuizzes";
import { toAdminQuizListing } from "@/utils/admin/quiz-list/toAdminQuizListing";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { AdminQuizListResults } from "./AdminQuizListResults";

const createProjects = (count: number) =>
  groupAdminQuizzes(
    Array.from({ length: count }, (_, index) =>
      createAdminQuiz({ id: `quiz-${index}`, title: `Quiz ${index}` }),
    ),
  );

const renderResults = (
  projects: AdminQuizProject[],
  change: Partial<AdminQuizFilters> = {},
) => {
  const filters = { ...DEFAULT_ADMIN_QUIZ_FILTERS, ...change };
  const onChange = vi.fn();

  renderInRoutes(
    <AdminQuizListResults
      listing={toAdminQuizListing(projects, filters, "pl")}
      hasCards
      filters={filters}
      onChange={onChange}
    />,
    ["/quiz"],
  );

  return onChange;
};

describe("AdminQuizListResults", () => {
  describe("given nothing that waits for a review", () => {
    it("says so", () => {
      renderResults([]);

      expect(
        screen.getByText("Nic nie czeka na sprawdzenie"),
      ).toBeInTheDocument();
    });
  });

  describe("given another tab that holds nothing", () => {
    it("says there are no quizzes", () => {
      renderResults([], { tab: "closed" });

      expect(screen.getByText("Brak quizów")).toBeInTheDocument();
    });
  });

  describe("given a search nothing meets", () => {
    it("takes the search and the filters back at once", () => {
      const onChange = renderResults(createProjects(1), {
        query: "wybory",
        gaps: ["topic"],
      });

      expect(
        screen.getByText("Nie znaleźliśmy quizu „wybory”"),
      ).toBeInTheDocument();

      fireEvent.click(
        screen.getByRole("button", { name: "Wyczyść wyszukiwanie i filtry" }),
      );

      expect(onChange).toHaveBeenCalledWith({
        query: "",
        topics: [],
        specialTags: [],
        types: [],
        gaps: [],
      });
    });
  });

  describe("given one page of quizzes", () => {
    it("has no pages to choose from", () => {
      renderResults(createProjects(20));

      expect(screen.getAllByRole("link")).toHaveLength(20);
      expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
    });
  });

  describe("given more than one page", () => {
    it("asks for the page chosen", () => {
      const onChange = renderResults(createProjects(21));

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(onChange).toHaveBeenCalledWith({ page: 2 });
    });
  });

  describe("when a column head is pressed", () => {
    it("asks for its order", () => {
      const onChange = renderResults(createProjects(2));

      fireEvent.click(screen.getByRole("button", { name: "Quiz" }));

      expect(onChange).toHaveBeenCalledWith({ sort: "title" });
    });
  });
});
