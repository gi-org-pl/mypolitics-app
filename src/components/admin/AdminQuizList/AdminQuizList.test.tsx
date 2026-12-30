import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "@/utils/admin/quiz-list/quiz-project/groupAdminQuizzes";
import { toAdminQuizListing } from "@/utils/admin/quiz-list/toAdminQuizListing";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { AdminQuizList } from "./AdminQuizList";
import type { AdminQuizListProps } from "./AdminQuizList.types";

const renderList = (
  props: Pick<AdminQuizListProps, "status"> & Partial<AdminQuizListProps>,
) =>
  renderInRoutes(
    <AdminQuizList
      hasCards
      filters={DEFAULT_ADMIN_QUIZ_FILTERS}
      onChange={vi.fn()}
      onRetry={vi.fn()}
      {...props}
    />,
    ["/quiz"],
  );

describe("<AdminQuizList />", () => {
  describe("while the quizzes are read", () => {
    it("shows the toolbar over bars in place of the rows", () => {
      renderList({ status: "loading" });

      expect(
        screen.getByRole("button", { name: "Do sprawdzenia" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("list", { name: "Wczytujemy quizy" }),
      ).toBeInTheDocument();
    });
  });

  describe("given quizzes that could not be read", () => {
    it("offers to read them again", () => {
      renderList({ status: "failed" });

      expect(
        screen.getByRole("button", { name: /ponownie/ }),
      ).toBeInTheDocument();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given quizzes", () => {
    it("lists them and says how many there are", () => {
      renderList({
        status: "ready",
        listing: toAdminQuizListing(
          groupAdminQuizzes([createAdminQuiz({ title: "Podatki" })]),
          DEFAULT_ADMIN_QUIZ_FILTERS,
          "pl",
        ),
      });

      expect(screen.getByRole("link", { name: "Podatki" })).toBeInTheDocument();
      expect(screen.getByRole("status")).toHaveTextContent("Pasuje 1 quiz");
    });
  });
});
