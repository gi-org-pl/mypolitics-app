import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type {
  AdminQuizFilter,
  ReviewQueueOutcome,
  ReviewQueueQuery,
} from "@/types/admin";

import { useReviewQueue } from "./useReviewQueue";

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
  describe("while the first page is read", () => {
    it("has no outcome", () => {
      const { result } = renderHook(() =>
        useReviewQueue("in-review", 1, "pl", () => new Promise(() => {})),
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
        useReviewQueue("draft", 2, "en", load),
      );

      await waitFor(() => expect(result.current.outcome).toEqual(listed(2)));
      expect(load).toHaveBeenCalledWith(
        {
          statuses: ["DRAFT", "BACK_FOR_FIXES"],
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
          useReviewQueue("in-review", page, "pl", load),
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
          useReviewQueue(filter, 1, "pl", load),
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

  describe("when another filter is chosen after a failure", () => {
    it("has no outcome while it is read", async () => {
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockImplementationOnce(() => new Promise(() => {}));
      const { result, rerender } = renderHook(
        ({ filter }: { filter: AdminQuizFilter }) =>
          useReviewQueue(filter, 1, "pl", load),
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
        useReviewQueue("in-review", 1, "pl", load),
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
        useReviewQueue("in-review", 1, "pl", load),
      );

      unmount();

      expect(signal?.aborted).toBe(true);
    });
  });
});
