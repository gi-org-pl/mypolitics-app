import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import type { ReviewQueueOutcome } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizList } from "./AdminQuizList";
import type { AdminQuizListProps } from "./AdminQuizList.types";

// A fictional page of the review queue, the first of two.
const LISTED: ReviewQueueOutcome = {
  kind: "listed",
  page: {
    items: [
      {
        id: "a",
        title: "Quiz o klimacie",
        status: "READY_FOR_REVIEW",
        isPublic: true,
        tags: [],
        slugs: [],
        createdAt: "2026-12-01T10:00:00.000Z",
      },
    ],
    page: 1,
    pageSize: 100,
    totalCount: 101,
    totalPages: 2,
  },
};

const renderList = (props: Partial<AdminQuizListProps> = {}) => {
  const handlers = {
    onFilterChange: vi.fn(),
    onTagChange: vi.fn(),
    onSearchChange: vi.fn(),
    onPageChange: vi.fn(),
    onRetry: vi.fn(),
  };
  renderWithI18n(
    <MemoryRouter>
      <AdminQuizList
        outcome={LISTED}
        filter="in-review"
        search=""
        waitingCount={101}
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return handlers;
};

describe("<AdminQuizList />", () => {
  describe("given a page of the queue and how many wait", () => {
    it("shows the filters with the count of what waits, and the quizzes of the page", () => {
      renderList();

      expect(
        screen.getByRole("tab", { name: "Do sprawdzenia (101)" }),
      ).toHaveAttribute("aria-selected", "true");
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Quiz o klimacie");
    });
  });

  describe("while the count is not known", () => {
    it("shows the tab without a count", () => {
      renderList({ waitingCount: undefined });

      expect(
        screen.getByRole("tab", { name: "Do sprawdzenia" }),
      ).toBeInTheDocument();
    });
  });

  describe("when a topic is chosen and taken back", () => {
    it("asks for it, then for every topic", () => {
      const { onTagChange } = renderList({ tag: "history" });

      expect(screen.getByRole("button", { name: "Historia" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );

      fireEvent.click(screen.getByRole("button", { name: "Rozrywka" }));
      fireEvent.click(screen.getByRole("button", { name: "Wszystkie" }));

      expect(onTagChange).toHaveBeenNthCalledWith(1, "entertainment");
      expect(onTagChange).toHaveBeenNthCalledWith(2, undefined);
    });
  });

  describe("when another filter is chosen", () => {
    it("asks for it", () => {
      const { onFilterChange } = renderList();

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Opublikowane" }));
      fireEvent.click(screen.getByRole("tab", { name: "Opublikowane" }));

      expect(onFilterChange).toHaveBeenCalledWith("approved");
    });
  });

  describe("when a search is typed", () => {
    it("passes it on", () => {
      const { onSearchChange } = renderList();

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
        {
          target: { value: "klimat" },
        },
      );

      expect(onSearchChange).toHaveBeenCalledWith("klimat");
    });
  });

  describe("when another page is chosen", () => {
    it("asks for it", () => {
      const { onPageChange } = renderList();

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(onPageChange).toHaveBeenCalledWith(2);
    });
  });

  describe("while the next page is read", () => {
    it("keeps the last page, marked as busy", () => {
      renderList({ isUpdating: true });

      expect(
        screen.getByText("Quiz o klimacie").closest("[aria-busy]"),
      ).toHaveAttribute("aria-busy", "true");
    });
  });
});
