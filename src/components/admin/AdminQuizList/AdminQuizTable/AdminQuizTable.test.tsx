import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizTab } from "@/types/admin-quizzes";
import { createAdminQuiz } from "@/utils/admin/quiz-list/createAdminQuiz.fixtures";
import { groupAdminQuizzes } from "@/utils/admin/quiz-list/quiz-project/groupAdminQuizzes";
import { renderInRoutes } from "@/utils/vitest/renderInRoutes";

import { AdminQuizTable } from "./AdminQuizTable";

const WAITING = createAdminQuiz({ id: "waiting", title: "Klimat" });
const LIVE = createAdminQuiz({
  id: "live",
  title: "Podatki",
  status: "PUBLISHED",
});
const NEXT = createAdminQuiz({
  id: "next",
  title: "Podatki",
  previousVersionId: "live",
});

const renderTable = (
  quizzes: (typeof WAITING)[],
  tab: AdminQuizTab,
  senders?: ReadonlyMap<string, string>,
) =>
  renderInRoutes(
    <AdminQuizTable
      rows={groupAdminQuizzes(quizzes).map((project) => ({
        project,
        front: project.versions[0],
      }))}
      tab={tab}
      sort="newest"
      hasCards
      senders={senders}
      onSortChange={vi.fn()}
    />,
    ["/quiz"],
  );

const getHead = () => screen.getByRole("group", { name: "Sortuj" });

describe("AdminQuizTable", () => {
  it("has one row for every project", () => {
    renderTable([WAITING, LIVE, NEXT], "all");

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  describe("given only quizzes that wait for their first review", () => {
    it("has no status column, as they all have one status", () => {
      renderTable([WAITING], "in-review");

      expect(within(getHead()).queryByText("Status")).not.toBeInTheDocument();
      expect(
        screen.queryByText("Czeka na sprawdzenie"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a new version among what waits", () => {
    it("marks it in the status column", () => {
      renderTable([WAITING, LIVE, NEXT], "in-review");

      expect(within(getHead()).getByText("Status")).toBeInTheDocument();
      expect(screen.getAllByText("Nowa wersja")).toHaveLength(1);
    });
  });

  describe("given senders that may not be known", () => {
    it("has no column for them", () => {
      renderTable([WAITING], "all");

      expect(
        within(getHead()).queryByText("Wysłane przez"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given known senders", () => {
    it("has a column for them", () => {
      renderTable([WAITING], "all", new Map());

      expect(within(getHead()).getByText("Wysłane przez")).toBeInTheDocument();
    });
  });
});
