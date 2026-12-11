import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { listReviewQueue } from "@/services/admin/client/listReviewQueue";
import type { AdminQuizFilter, ReviewQueueOutcome } from "@/types/admin";

import { useWaitingQuizCount } from "./useWaitingQuizCount";

vi.mock("@/services/admin/client/listReviewQueue");

const listed = (totalCount: number): ReviewQueueOutcome => ({
  kind: "listed",
  page: { items: [], page: 1, pageSize: 100, totalCount, totalPages: 1 },
});

type Load = (signal: AbortSignal) => Promise<number | undefined>;

interface Props {
  filter: AdminQuizFilter;
  outcome?: ReviewQueueOutcome;
}

describe("useWaitingQuizCount()", () => {
  describe("given no loader, under another filter", () => {
    it("asks the queue of the API for the smallest page of what waits", async () => {
      vi.mocked(listReviewQueue).mockResolvedValue(listed(5));
      const { result } = renderHook(() =>
        useWaitingQuizCount({ filter: "approved" }),
      );

      await waitFor(() => expect(result.current).toBe(5));
      expect(listReviewQueue).toHaveBeenCalledWith(
        expect.anything(),
        { statuses: ["READY_FOR_REVIEW"], pageSize: 1 },
        expect.any(AbortSignal),
      );
    });

    it("has no count when the queue refuses", async () => {
      vi.mocked(listReviewQueue)
        .mockClear()
        .mockResolvedValue({ kind: "forbidden" });
      const { result } = renderHook(() =>
        useWaitingQuizCount({ filter: "all" }),
      );

      await waitFor(() => expect(listReviewQueue).toHaveBeenCalledOnce());
      await act(async () => {});
      expect(result.current).toBeUndefined();
    });
  });

  describe("given a page of what waits", () => {
    it("is its total, without asking", () => {
      const load = vi.fn<Load>();
      const { result } = renderHook(() =>
        useWaitingQuizCount({ filter: "in-review", outcome: listed(7) }, load),
      );

      expect(result.current).toBe(7);
      expect(load).not.toHaveBeenCalled();
    });
  });

  describe("given what waits, of one topic", () => {
    it("asks the queue for every quiz that waits, not the total of the topic", async () => {
      const load = vi.fn<Load>().mockResolvedValue(9);
      const { result } = renderHook(() =>
        useWaitingQuizCount(
          { filter: "in-review", tag: "history", outcome: listed(2) },
          load,
        ),
      );

      await waitFor(() => expect(result.current).toBe(9));
    });
  });

  describe("given what waits, still read or failed, with no count known", () => {
    it.each<[string, ReviewQueueOutcome | undefined]>([
      ["being read", undefined],
      ["failed", { kind: "failed" }],
    ])("is not known while %s", (_, outcome) => {
      const { result } = renderHook(() =>
        useWaitingQuizCount({ filter: "in-review", outcome }, vi.fn<Load>()),
      );

      expect(result.current).toBeUndefined();
    });
  });

  describe("when what waits is read again after a count was known", () => {
    it("keeps the last count until the page is read", async () => {
      const { result, rerender } = renderHook(
        (props: Props) => useWaitingQuizCount(props, vi.fn<Load>()),
        { initialProps: { filter: "in-review", outcome: listed(7) } },
      );

      await waitFor(() => expect(result.current).toBe(7));
      rerender({ filter: "in-review", outcome: undefined });

      expect(result.current).toBe(7);

      rerender({ filter: "in-review", outcome: listed(8) });

      expect(result.current).toBe(8);
    });
  });

  describe("given another filter", () => {
    it("asks the queue once and is its count", async () => {
      const load = vi.fn<Load>().mockResolvedValue(4);
      const { result, rerender } = renderHook(() =>
        useWaitingQuizCount({ filter: "approved", outcome: listed(30) }, load),
      );

      await waitFor(() => expect(result.current).toBe(4));
      rerender();
      expect(load).toHaveBeenCalledOnce();
    });

    it("is not known when the count could not be read", async () => {
      const load = vi.fn<Load>().mockResolvedValue(undefined);
      const { result } = renderHook(() =>
        useWaitingQuizCount({ filter: "draft" }, load),
      );

      await waitFor(() => expect(load).toHaveBeenCalledOnce());
      expect(result.current).toBeUndefined();
    });
  });

  describe("when the list moves to what waits while the count is read", () => {
    it("ignores the late answer and cancels the reading", async () => {
      let signal: AbortSignal | undefined;
      let answer: ((count: number) => void) | undefined;
      const load: Load = (received) => {
        signal = received;

        return new Promise((resolve) => {
          answer = resolve;
        });
      };
      const { result, rerender } = renderHook(
        (props: Props) => useWaitingQuizCount(props, load),
        { initialProps: { filter: "closed" } },
      );

      rerender({ filter: "in-review" });
      answer?.(9);
      await Promise.resolve();

      expect(signal?.aborted).toBe(true);
      expect(result.current).toBeUndefined();
    });
  });

  describe("given a search", () => {
    it("asks the queue for every quiz that waits, not the total of the search", async () => {
      const load = vi.fn<Load>().mockResolvedValue(9);
      const { result } = renderHook(() =>
        useWaitingQuizCount(
          { filter: "in-review", search: "klimat", outcome: listed(2) },
          load,
        ),
      );

      await waitFor(() => expect(result.current).toBe(9));
    });
  });

  describe("given a page that is still the one of the last search", () => {
    it("keeps the last count instead of its total", async () => {
      const { result, rerender } = renderHook(
        ({ isUpdating }: { isUpdating: boolean }) =>
          useWaitingQuizCount({
            filter: "in-review",
            search: "",
            outcome: listed(isUpdating ? 2 : 7),
            isUpdating,
          }),
        { initialProps: { isUpdating: false } },
      );

      expect(result.current).toBe(7);

      rerender({ isUpdating: true });

      expect(result.current).toBe(7);
    });
  });
});
