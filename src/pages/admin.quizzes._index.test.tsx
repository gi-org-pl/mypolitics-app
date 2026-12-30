import { fireEvent, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ReviewQueueOutcome } from "@/types/admin";
import { useReviewQueue } from "@/utils/admin/quizzes/useReviewQueue";
import { useWaitingQuizCount } from "@/utils/admin/quizzes/useWaitingQuizCount";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import AdminQuizzesRoute, { meta } from "./admin.quizzes._index";

vi.mock("@/utils/admin/quizzes/useReviewQueue");
vi.mock("@/utils/admin/quizzes/useWaitingQuizCount");

// A fictional page of the queue: the first of two.
const listed = (page = 1, totalPages = 2): ReviewQueueOutcome => ({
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
      {
        id: "b",
        title: "Quiz o podatkach",
        status: "READY_FOR_REVIEW",
        isPublic: true,
        tags: [],
        slugs: [],
        createdAt: "2026-12-02T10:00:00.000Z",
      },
    ],
    page,
    pageSize: 100,
    totalCount: 102,
    totalPages,
  },
});

const answer = (outcome: ReviewQueueOutcome) =>
  vi.mocked(useReviewQueue).mockReturnValue({
    outcome,
    isUpdating: false,
    retry: vi.fn(),
  });

const renderAt = (address: string) => {
  const router = createMemoryRouter(
    [{ path: "/admin/quizzes", element: <AdminQuizzesRoute /> }],
    { initialEntries: [address] },
  );
  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("the /admin/quizzes page", () => {
  beforeEach(() => {
    answer(listed());
    vi.mocked(useWaitingQuizCount).mockReturnValue(102);
  });

  describe("given no query", () => {
    it("reads the first page of what waits, in the language of the page, with its count", () => {
      renderAt("/admin/quizzes");

      expect(useReviewQueue).toHaveBeenCalledWith(
        { filter: "in-review", search: "", page: 1 },
        "pl",
      );
      expect(useWaitingQuizCount).toHaveBeenCalledWith({
        filter: "in-review",
        search: "",
        outcome: listed(),
        isUpdating: false,
      });
      expect(
        screen.getByRole("tab", { name: "Do sprawdzenia (102)" }),
      ).toBeInTheDocument();
      expect(screen.getAllByRole("link")).toHaveLength(2);
    });
  });

  describe("given a filter, a search and a page in the address", () => {
    it("reads that page of the filter and the search", () => {
      answer(listed(2));
      renderAt("/admin/quizzes?status=all&q=podatk&page=2");

      expect(useReviewQueue).toHaveBeenCalledWith(
        { filter: "all", search: "podatk", page: 2 },
        "pl",
      );
      expect(screen.getAllByRole("link")).toHaveLength(2);
      expect(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
      ).toHaveValue("podatk");
    });
  });

  describe("given a page past the last one", () => {
    it("moves to the last page in place", async () => {
      answer(listed(9, 2));
      const router = renderAt("/admin/quizzes?page=9");

      await waitFor(() => expect(router.state.location.search).toBe("?page=2"));
      expect(router.state.historyAction).toBe("REPLACE");
    });
  });

  describe("when a filter is chosen", () => {
    it("puts it in the address, from the first page", () => {
      const router = renderAt("/admin/quizzes?q=quiz&page=2");

      fireEvent.mouseDown(screen.getByRole("tab", { name: "Opublikowane" }));
      fireEvent.click(screen.getByRole("tab", { name: "Opublikowane" }));

      expect(router.state.location.search).toBe("?status=approved&q=quiz");
    });
  });

  describe("given a topic in the address", () => {
    it("reads the quizzes of that topic and counts what waits apart", () => {
      renderAt("/admin/quizzes?topic=history");

      expect(useReviewQueue).toHaveBeenCalledWith(
        { filter: "in-review", tag: "history", search: "", page: 1 },
        "pl",
      );
      expect(useWaitingQuizCount).toHaveBeenCalledWith({
        filter: "in-review",
        tag: "history",
        search: "",
        outcome: listed(),
        isUpdating: false,
      });
      expect(screen.getByRole("button", { name: "Historia" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  });

  describe("when a topic is chosen", () => {
    it("puts it in the address, from the first page", () => {
      const router = renderAt("/admin/quizzes?page=2");

      fireEvent.click(screen.getByRole("button", { name: "Wybory" }));

      expect(router.state.location.search).toBe("?topic=elections");
      expect(router.state.historyAction).toBe("PUSH");
    });
  });

  describe("when a page is chosen", () => {
    it("puts it in the address", () => {
      const router = renderAt("/admin/quizzes");

      fireEvent.click(screen.getByRole("button", { name: "2" }));

      expect(router.state.location.search).toBe("?page=2");
      expect(router.state.historyAction).toBe("PUSH");
    });
  });

  describe("when a search is typed", () => {
    it("replaces the address with it", () => {
      const router = renderAt("/admin/quizzes");

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
        {
          target: { value: "klimat" },
        },
      );

      expect(router.state.location.search).toBe("?q=klimat");
      expect(router.state.historyAction).toBe("REPLACE");
    });

    it("starts again from the first page", () => {
      const router = renderAt("/admin/quizzes?page=2");

      fireEvent.change(
        screen.getByRole("searchbox", { name: "Szukaj quizu" }),
        {
          target: { value: "klimat" },
        },
      );

      expect(router.state.location.search).toBe("?q=klimat");
    });
  });

  it("is not indexed", () => {
    expect(
      meta({ matches: [] } as unknown as Parameters<typeof meta>[0]),
    ).toContainEqual({ name: "robots", content: "noindex" });
  });
});
