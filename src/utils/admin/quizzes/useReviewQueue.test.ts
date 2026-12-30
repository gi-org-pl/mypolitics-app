import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ADMIN_QUIZ_SEARCH_DELAY_MS } from "@/constants/admin";
import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type {
  AdminQuizFilter,
  ReviewQueueOutcome,
  ReviewQueueQuery,
} from "@/types/admin";

import { useReviewQueue } from "./useReviewQueue";

vi.mock("@/services/admin/client/listReviewQueue");

const listed = (page: number): ReviewQueueOutcome => ({
  kind: "listed",
  page: {
    items: [
      {
        id: `quiz-${page}`,
        title: "Quiz A",
        status: "READY_FOR_REVIEW",
        isPublic: true,
        tags: [],
        slugs: [],
        createdAt: "2026-12-01T10:00:00.000Z",
      },
    ],
    page,
    pageSize: 100,
    totalCount: 150,
    totalPages: 2,
  },
});

type Load = (
  query: ReviewQueueQuery,
  signal: AbortSignal,
) => Promise<ReviewQueueOutcome>;

describe("useReviewQueue()", () => {
  describe("given no loader", () => {
    it("reads the review queue of the API", async () => {
      vi.mocked(listReviewQueue).mockResolvedValue(listed(1));
      const { result } = renderHook(() =>
        useReviewQueue({ filter: "in-review", search: "", page: 1 }, "pl"),
      );

      await waitFor(() => expect(result.current.outcome).toEqual(listed(1)));
      expect(listReviewQueue).toHaveBeenCalledWith(
        expect.anything(),
        {
          statuses: ["READY_FOR_REVIEW"],
          search: "",
          language: "pl",
          page: 1,
          pageSize: 100,
        },
        expect.any(AbortSignal),
      );
    });
  });

  describe("when the page changes before the last one is read", () => {
    it("ignores the late answer", async () => {
      let answerFirst: ((outcome: ReviewQueueOutcome) => void) | undefined;
      const load = vi
        .fn<Load>()
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              answerFirst = resolve;
            }),
        )
        .mockResolvedValueOnce(listed(2));
      const { result, rerender } = renderHook(
        ({ page }: { page: number }) =>
          useReviewQueue({ filter: "in-review", search: "", page }, "pl", load),
        { initialProps: { page: 1 } },
      );

      rerender({ page: 2 });
      await waitFor(() => expect(result.current.outcome).toEqual(listed(2)));
      await act(async () => answerFirst?.(listed(1)));

      expect(result.current.outcome).toEqual(listed(2));
    });
  });

  describe("while the first page is read", () => {
    it("has no outcome", () => {
      const { result } = renderHook(() =>
        useReviewQueue(
          { filter: "in-review", search: "", page: 1 },
          "pl",
          () => new Promise(() => {}),
        ),
      );

      expect(result.current).toMatchObject({
        outcome: undefined,
        isUpdating: false,
      });
    });
  });

  describe("given a filter, a page and a language", () => {
    it("asks for the statuses of the filter, a full page, and lists it", async () => {
      const load = vi.fn<Load>(() => Promise.resolve(listed(2)));
      const { result } = renderHook(() =>
        useReviewQueue({ filter: "draft", search: "", page: 2 }, "en", load),
      );

      await waitFor(() => expect(result.current.outcome).toEqual(listed(2)));
      expect(load).toHaveBeenCalledWith(
        {
          statuses: ["DRAFT", "BACK_FOR_FIXES"],
          search: "",
          language: "en",
          page: 2,
          pageSize: 100,
        },
        expect.any(AbortSignal),
      );
    });
  });

  describe("when another page is chosen", () => {
    it("keeps the last page, marked as updating, until the next one is read", async () => {
      let answer: ((outcome: ReviewQueueOutcome) => void) | undefined;
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce(listed(1))
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              answer = resolve;
            }),
        );
      const { result, rerender } = renderHook(
        ({ page }: { page: number }) =>
          useReviewQueue({ filter: "in-review", search: "", page }, "pl", load),
        { initialProps: { page: 1 } },
      );

      await waitFor(() => expect(result.current.outcome).toEqual(listed(1)));
      rerender({ page: 2 });

      expect(result.current).toMatchObject({
        outcome: listed(1),
        isUpdating: true,
      });

      await act(async () => answer?.(listed(2)));

      expect(result.current).toMatchObject({
        outcome: listed(2),
        isUpdating: false,
      });
    });
  });

  describe("when another filter is chosen", () => {
    it("has no outcome while it is read, rather than the page of the last filter", async () => {
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce(listed(1))
        .mockImplementationOnce(() => new Promise(() => {}));
      const { result, rerender } = renderHook(
        ({ filter }: { filter: AdminQuizFilter }) =>
          useReviewQueue({ filter, search: "", page: 1 }, "pl", load),
        { initialProps: { filter: "in-review" as AdminQuizFilter } },
      );

      await waitFor(() => expect(result.current.outcome).toEqual(listed(1)));
      rerender({ filter: "approved" });

      expect(result.current).toMatchObject({
        outcome: undefined,
        isUpdating: false,
      });
    });
  });

  describe("given a topic", () => {
    it("asks the queue for the quizzes with that tag", async () => {
      const load = vi.fn<Load>().mockResolvedValue(listed(1));

      renderHook(() =>
        useReviewQueue(
          { filter: "all", tag: "history", search: "", page: 1 },
          "pl",
          load,
        ),
      );

      await waitFor(() =>
        expect(load).toHaveBeenCalledWith(
          expect.objectContaining({ tags: ["history"] }),
          expect.any(AbortSignal),
        ),
      );
    });
  });

  describe("when another topic is chosen", () => {
    it("has no outcome while it is read, rather than the page of the last topic", async () => {
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce(listed(1))
        .mockImplementationOnce(() => new Promise(() => {}));
      const { result, rerender } = renderHook(
        ({ tag }: { tag?: "history" }) =>
          useReviewQueue(
            { filter: "in-review", tag, search: "", page: 1 },
            "pl",
            load,
          ),
        { initialProps: {} as { tag?: "history" } },
      );

      await waitFor(() => expect(result.current.outcome).toEqual(listed(1)));
      rerender({ tag: "history" });

      expect(result.current).toMatchObject({
        outcome: undefined,
        isUpdating: false,
      });
    });
  });

  describe("when another filter is chosen after a failure", () => {
    it("has no outcome while it is read", async () => {
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockImplementationOnce(() => new Promise(() => {}));
      const { result, rerender } = renderHook(
        ({ filter }: { filter: AdminQuizFilter }) =>
          useReviewQueue({ filter, search: "", page: 1 }, "pl", load),
        { initialProps: { filter: "in-review" as AdminQuizFilter } },
      );

      await waitFor(() =>
        expect(result.current.outcome).toEqual({ kind: "failed" }),
      );
      rerender({ filter: "all" });

      expect(result.current).toMatchObject({
        outcome: undefined,
        isUpdating: false,
      });
    });
  });

  describe("when retried", () => {
    it("reads the page again", async () => {
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValueOnce(listed(1));
      const { result } = renderHook(() =>
        useReviewQueue(
          { filter: "in-review", search: "", page: 1 },
          "pl",
          load,
        ),
      );

      await waitFor(() =>
        expect(result.current.outcome).toEqual({ kind: "failed" }),
      );
      act(() => result.current.retry());

      await waitFor(() => expect(result.current.outcome).toEqual(listed(1)));
      expect(load).toHaveBeenCalledTimes(2);
    });
  });

  describe("when the component goes away", () => {
    it("cancels the reading", () => {
      let signal: AbortSignal | undefined;
      const load: Load = (_, received) => {
        signal = received;

        return new Promise(() => {});
      };
      const { unmount } = renderHook(() =>
        useReviewQueue(
          { filter: "in-review", search: "", page: 1 },
          "pl",
          load,
        ),
      );

      unmount();

      expect(signal?.aborted).toBe(true);
    });
  });

  describe("given a search", () => {
    it("asks the queue for it once the typing pauses, keeping the last page meanwhile", async () => {
      vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });

      try {
        const load = vi.fn<Load>().mockResolvedValue(listed(1));
        const { result, rerender } = renderHook(
          ({ search }: { search: string }) =>
            useReviewQueue(
              { filter: "in-review", search, page: 1 },
              "pl",
              load,
            ),
          { initialProps: { search: "" } },
        );

        await act(async () => {});
        expect(load).toHaveBeenCalledTimes(1);

        rerender({ search: "kli" });
        rerender({ search: "klimat " });

        expect(result.current).toMatchObject({
          outcome: listed(1),
          isUpdating: true,
        });
        expect(load).toHaveBeenCalledTimes(1);

        await act(async () => {
          vi.advanceTimersByTime(ADMIN_QUIZ_SEARCH_DELAY_MS);
        });

        expect(load).toHaveBeenCalledTimes(2);
        expect(load).toHaveBeenLastCalledWith(
          expect.objectContaining({ search: "klimat" }),
          expect.any(AbortSignal),
        );
        expect(result.current.isUpdating).toBe(false);
      } finally {
        vi.useRealTimers();
      }
    });

    it("asks at once for a search already in the address", async () => {
      const load = vi.fn<Load>().mockResolvedValue(listed(1));

      renderHook(() =>
        useReviewQueue(
          { filter: "all", search: "klimat", page: 1 },
          "pl",
          load,
        ),
      );

      await waitFor(() =>
        expect(load).toHaveBeenCalledWith(
          expect.objectContaining({ search: "klimat" }),
          expect.any(AbortSignal),
        ),
      );
    });
  });
});
