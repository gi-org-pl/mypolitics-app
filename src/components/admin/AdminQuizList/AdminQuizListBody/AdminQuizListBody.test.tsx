import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import type { ReviewQueueItem, ReviewQueueOutcome } from "@/types/admin";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizListBody } from "./AdminQuizListBody";
import type { AdminQuizListBodyProps } from "./AdminQuizListBody.types";

// Fictional quizzes of the queue.
const item = (
  id: string,
  title: string,
  status: ReviewQueueItem["status"],
): ReviewQueueItem => ({
  id,
  title,
  status,
  isPublic: true,
  tags: [],
  createdAt: "2026-12-01T10:00:00.000Z",
});

const listed = (
  items: ReviewQueueItem[],
  page = 1,
  totalPages = 1,
): ReviewQueueOutcome => ({
  kind: "listed",
  page: {
    items,
    page,
    pageSize: 100,
    totalCount: items.length,
    totalPages,
  },
});

const LISTED = listed([
  item("a", "Quiz o klimacie", "READY_FOR_REVIEW"),
  item("b", "Szkic o podatkach", "READY_FOR_REVIEW"),
]);

const renderBody = (props: Partial<AdminQuizListBodyProps> = {}) => {
  const handlers = { onPageChange: vi.fn(), onRetry: vi.fn() };

  renderWithI18n(
    <MemoryRouter>
      <AdminQuizListBody
        outcome={LISTED}
        isUpdating={false}
        filter="in-review"
        search=""
        {...handlers}
        {...props}
      />
    </MemoryRouter>,
  );

  return handlers;
};

describe("<AdminQuizListBody />", () => {
  describe("while the first page is read", () => {
    it("shows busy grey rows", () => {
      renderBody({ outcome: undefined });

      expect(
        screen.getByRole("list", { name: "Wczytujemy quizy" }),
      ).toHaveAttribute("aria-busy", "true");
    });
  });

  describe("given a page of the queue", () => {
    it("shows its quizzes, without pages when there is one", () => {
      renderBody();

      expect(
        screen.getAllByRole("link").map((link) => link.textContent),
      ).toEqual([
        expect.stringContaining("Quiz o klimacie"),
        expect.stringContaining("Szkic o podatkach"),
      ]);
      expect(
        screen.queryByRole("navigation", { name: "Strony listy quizów" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a search", () => {
    it("shows the quizzes of the page whose title contains it", () => {
      renderBody({ search: "klimat" });

      expect(screen.getAllByRole("link")).toHaveLength(1);
      expect(screen.getByRole("link")).toHaveTextContent("Quiz o klimacie");
    });
  });

  describe("given a quiz in a status the filter does not let through", () => {
    it("leaves it out", () => {
      renderBody({
        outcome: listed([item("c", "Stary quiz", "PUBLISHED")]),
      });

      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given more than one page", () => {
    it("shows the pages and asks for the one chosen", () => {
      const { onPageChange } = renderBody({
        outcome: listed(
          [item("a", "Quiz o klimacie", "READY_FOR_REVIEW")],
          1,
          3,
        ),
      });

      expect(
        screen.getByRole("navigation", { name: "Strony listy quizów" }),
      ).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(onPageChange).toHaveBeenCalledWith(2);
    });
  });

  describe("while the next page is read", () => {
    it("keeps the last page, faded and busy", () => {
      renderBody({ isUpdating: true });

      const links = screen.getAllByRole("link");

      expect(links).toHaveLength(2);
      expect(links[0].closest("[aria-busy]")).toHaveAttribute(
        "aria-busy",
        "true",
      );
    });
  });

  describe("given nothing in review", () => {
    it("says nothing waits", () => {
      renderBody({ outcome: listed([]) });

      expect(
        screen.getByText("Nic nie czeka na sprawdzenie"),
      ).toBeInTheDocument();
    });
  });

  describe("given an empty filter other than the review", () => {
    it("says there are no quizzes", () => {
      renderBody({ outcome: listed([]), filter: "draft" });

      expect(screen.getByText("Brak quizów")).toBeInTheDocument();
    });
  });

  describe("given a search nothing matches", () => {
    it("says so", () => {
      renderBody({ search: "wybory" });

      expect(
        screen.getByText("Nic nie pasuje do wyszukiwania"),
      ).toBeInTheDocument();
    });
  });

  describe("given a page that could not be read", () => {
    it("offers a retry", () => {
      const { onRetry } = renderBody({ outcome: { kind: "failed" } });

      fireEvent.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });
});
