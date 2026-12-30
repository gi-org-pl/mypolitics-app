import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { MyQuiz } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizVersion } from "./MyQuizVersion";
import type { MyQuizVersionProps } from "./MyQuizVersion.types";

const createVersion = (overrides: Partial<MyQuiz> = {}) =>
  createMyQuiz({
    id: "a2",
    source: "account",
    title: "Miasto",
    status: "published",
    changedAt: "2026-12-20T09:00:00.000Z",
    version: { id: "a2", createdAt: "2026-12-03T09:00:00.000Z" },
    ...overrides,
  });

const render = (props: Partial<MyQuizVersionProps> = {}) => {
  const handlers = createMyQuizHandlers();
  const onDismissFailure = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <ul>
        <MyQuizVersion
          quiz={createVersion()}
          number={2}
          isLive={false}
          title="Miasto"
          layout="card"
          handlers={handlers}
          onDismissFailure={onDismissFailure}
          {...props}
        />
      </ul>
    </MemoryRouter>,
  );

  return { handlers, onDismissFailure };
};

describe("<MyQuizVersion />", () => {
  describe("given a published version people take", () => {
    it("shows its number, that it is the current one, its status and its day", () => {
      render({ isLive: true });

      expect(screen.getByText("Wersja 2")).toBeVisible();
      expect(screen.getByText("Aktualna")).toBeVisible();
      expect(screen.getByText("Opublikowany")).toBeVisible();
      expect(screen.getByText("03.12.2026")).toBeVisible();
    });

    it("opens nothing, as its card would not", () => {
      render();

      expect(screen.queryByRole("link", { name: "Wersja 2" })).toBeNull();
      expect(screen.queryByRole("button", { name: "Wersja 2" })).toBeNull();
    });
  });

  describe("given its title", () => {
    it("is shown when it is not the one of the newest version", () => {
      render({ title: "Miasto i gmina" });

      expect(screen.getByText("Miasto")).toBeVisible();
    });

    it("is not repeated when it is", () => {
      render();

      expect(screen.queryByText("Miasto")).toBeNull();
    });
  });

  describe("given a draft of this browser", () => {
    it("opens it in the editor", () => {
      render({ quiz: createVersion({ source: "device", status: "draft" }) });

      expect(screen.getByRole("link", { name: "Wersja 2" })).toHaveAttribute(
        "href",
        "/editor/a2",
      );
    });
  });

  describe("given a version the review sent back", () => {
    it("copies this version from its number and from the note", () => {
      const { handlers } = render({
        quiz: createVersion({ status: "returned", reviewNote: "Popraw osie." }),
      });

      expect(screen.getByText("Popraw osie.")).toBeVisible();
      fireEvent.click(screen.getByRole("button", { name: "Wersja 2" }));
      fireEvent.click(
        screen.getByRole("button", { name: "Popraw: Miasto, wersja 2" }),
      );

      expect(handlers.onCopy).toHaveBeenCalledTimes(2);
      expect(handlers.onCopy).toHaveBeenCalledWith("a2");
    });
  });

  describe("when its menu is used", () => {
    it("acts on this version", () => {
      const quiz = createVersion({ status: "draft" });
      const { handlers } = render({ quiz });

      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: Miasto, wersja 2" }),
      );
      fireEvent.click(screen.getByRole("menuitem", { name: "Usuń" }));

      expect(handlers.onDelete).toHaveBeenCalledWith(quiz);
    });
  });

  describe("given a task on it that did not work", () => {
    it("says so, with its retry and dismissal", () => {
      const failure = {
        quizKey: "account-a2",
        kind: "copy" as const,
        retry: vi.fn(),
      };
      const { onDismissFailure } = render({ failure });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się skopiować quizu na to urządzenie.",
      );
      fireEvent.click(screen.getByRole("button", { name: "Ponów" }));
      expect(failure.retry).toHaveBeenCalledOnce();
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      expect(onDismissFailure).toHaveBeenCalledWith(failure);
    });
  });

  describe("while a task runs on it", () => {
    it("has its menu locked", () => {
      render({ busy: "delete" });

      expect(
        screen.getByRole("button", { name: "Więcej: Miasto, wersja 2" }),
      ).toBeDisabled();
    });
  });
});
