import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizzesList } from "./MyQuizzesList";
import type { MyQuizzesListProps } from "./MyQuizzesList.types";

// A quiz with no earlier version.
const createGroup = (overrides?: Partial<MyQuiz>) => ({
  front: createMyQuiz(overrides),
  earlier: [],
});

const render = (props: Partial<MyQuizzesListProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <MyQuizzesList
        groups={[]}
        isLoading={false}
        isEmpty={false}
        account="ready"
        layout="card"
        loadPreview={vi.fn().mockResolvedValue(undefined)}
        handlers={createMyQuizHandlers()}
        onDismissFailure={vi.fn()}
        onRetry={vi.fn()}
        {...props}
      />
    </MemoryRouter>,
  );

describe("<MyQuizzesList />", () => {
  describe("while the drafts are read", () => {
    it("is busy with three places in grey", () => {
      render({ isLoading: true, account: "loading" });

      expect(screen.getByRole("list", { name: "Moje quizy" })).toHaveAttribute(
        "aria-busy",
        "true",
      );
      expect(screen.getAllByTestId("my-quizzes-skeleton")).toHaveLength(3);
    });
  });

  describe("given quizzes and the account's on their way", () => {
    it("lists the quizzes in order with one grey place after them", () => {
      render({
        groups: [
          createGroup({ id: "1", title: "Pierwszy" }),
          createGroup({ id: "2", title: "Drugi" }),
        ],
        account: "loading",
      });

      expect(
        screen.getAllByRole("article").map((card) => card.textContent),
      ).toEqual([
        expect.stringContaining("Pierwszy"),
        expect.stringContaining("Drugi"),
      ]);
      expect(screen.getAllByTestId("my-quizzes-skeleton")).toHaveLength(1);
    });
  });

  describe("given an author with no quiz", () => {
    it("shows the dashed new quiz", () => {
      render({ isEmpty: true, account: "signed-out" });

      expect(screen.getByRole("link", { name: "Nowy quiz" })).toBeVisible();
      expect(screen.getByRole("link", { name: "Zaloguj się" })).toBeVisible();
    });
  });

  describe("given an account that did not answer", () => {
    it("ends with the row that says so", () => {
      render({ account: "failed" });

      expect(screen.getByRole("button", { name: "Ponów" })).toBeVisible();
    });
  });

  describe("given the phone's layout", () => {
    it("is one column of rows", () => {
      render({ layout: "row", groups: [createGroup()] });

      expect(screen.getByRole("list", { name: "Moje quizy" })).toHaveClass(
        "flex-col",
      );
    });
  });

  describe("given a task running on one quiz and a failure on another", () => {
    it("tells only those quizzes", () => {
      render({
        groups: [
          createGroup({ id: "1", title: "Pierwszy" }),
          createGroup({ id: "2", title: "Drugi" }),
          createGroup({ id: "2", source: "account", title: "Na koncie" }),
        ],
        busy: { quizKey: "device-1", kind: "duplicate" },
        failures: [{ quizKey: "device-2", kind: "export", retry: vi.fn() }],
      });

      expect(
        screen.getByRole("button", { name: "Więcej: Pierwszy" }),
      ).toBeDisabled();
      expect(
        screen.getByRole("button", { name: "Więcej: Drugi" }),
      ).toBeEnabled();
      expect(screen.getAllByRole("alert")).toHaveLength(1);
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się zapisać quizu do pliku.",
      );
    });
  });
});
