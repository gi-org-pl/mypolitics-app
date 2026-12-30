import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizGroup } from "./MyQuizGroup";
import type { MyQuizGroupProps } from "./MyQuizGroup.types";

const DRAFT = createMyQuiz({ id: "a2", title: "Miasto", status: "draft" });
const PUBLISHED = createMyQuiz({
  id: "a2",
  source: "account",
  title: "Miasto",
  status: "published",
});
const REPLACED = createMyQuiz({
  id: "a1",
  source: "account",
  title: "Miasto",
  status: "replaced",
});
const GROUP = {
  front: DRAFT,
  earlier: [PUBLISHED, REPLACED],
  live: PUBLISHED,
};

const render = (props: Partial<MyQuizGroupProps> = {}) => {
  const handlers = createMyQuizHandlers();

  renderWithI18n(
    <MemoryRouter>
      <MyQuizGroup
        group={GROUP}
        filter="all"
        layout="card"
        failures={[]}
        loadPreview={vi.fn().mockResolvedValue(undefined)}
        handlers={handlers}
        onDismissFailure={vi.fn()}
        {...props}
      />
    </MemoryRouter>,
  );

  return { handlers };
};

const getButton = (count: number) =>
  screen.getByRole("button", { name: `Wersje: ${count}` });

describe("<MyQuizGroup />", () => {
  describe("given a quiz with one version", () => {
    it("is its card alone", () => {
      render({ group: { front: DRAFT, earlier: [] } });

      expect(screen.getByRole("article")).toBeVisible();
      expect(screen.queryByRole("button", { name: /^Wersje/ })).toBeNull();
    });
  });

  describe("given a draft in front of a published version", () => {
    it("shows one card, says which version people take and keeps the others closed", () => {
      render();

      expect(screen.getAllByRole("article")).toHaveLength(1);
      expect(getButton(3)).toHaveAttribute("aria-expanded", "false");
      expect(screen.getByText("Wersja 2")).toBeVisible();
      expect(screen.getByText("Opublikowany")).toBeVisible();
      expect(screen.queryByRole("list", { name: "Miasto" })).toBeNull();
    });

    it("opens the earlier versions in place, with the current one marked", () => {
      render();
      fireEvent.click(getButton(3));

      expect(getButton(3)).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("list", { name: "Miasto" }).id).toBe(
        getButton(3).getAttribute("aria-controls"),
      );
      expect(screen.getAllByText(/^Wersja /)).toHaveLength(2);
      expect(screen.getByText("Aktualna")).toBeVisible();
      expect(screen.getAllByText("Opublikowany")).toHaveLength(1);
    });

    it("starts a new version from the version whose menu is used", () => {
      const { handlers } = render();
      fireEvent.click(getButton(3));
      fireEvent.click(
        screen.getByRole("button", { name: "Więcej: Miasto, wersja 2" }),
      );
      fireEvent.click(
        screen.getByRole("menuitem", { name: "Edytuj jako nową wersję" }),
      );

      expect(handlers.onNewVersion).toHaveBeenCalledWith(PUBLISHED);
    });
  });

  describe("given the published version in front", () => {
    it("does not name it a second time", () => {
      render({
        group: { front: PUBLISHED, earlier: [REPLACED], live: PUBLISHED },
      });

      expect(getButton(2)).toBeVisible();
      expect(screen.queryByText(/^Wersja/)).toBeNull();
    });
  });

  describe("given a filter only an earlier version is in", () => {
    it("has the versions open", () => {
      render({ filter: "published" });

      expect(getButton(3)).toHaveAttribute("aria-expanded", "true");
    });
  });

  describe("given a task that did not work", () => {
    it("opens the versions for an earlier one", () => {
      render({
        failures: [{ quizKey: "account-a1", kind: "export", retry: vi.fn() }],
      });

      expect(getButton(3)).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("alert")).toBeVisible();
    });

    it("keeps them closed for the newest, which has the id of its published version", () => {
      render({
        failures: [{ quizKey: "device-a2", kind: "export", retry: vi.fn() }],
      });

      expect(getButton(3)).toHaveAttribute("aria-expanded", "false");
      expect(screen.getAllByRole("alert")).toHaveLength(1);
    });
  });
});
