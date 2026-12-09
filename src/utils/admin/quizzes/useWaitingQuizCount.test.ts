import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminQuizFilter, ReviewQueueOutcome } from "@/types/admin";

import { useWaitingQuizCount } from "./useWaitingQuizCount";

const listed = (totalCount: number): ReviewQueueOutcome => ({
  kind: "listed",
  page: { items: [], page: 1, pageSize: 100, totalCount, totalPages: 1 },
});

type Load = (signal: AbortSignal) => Promise<number | undefined>;

describe("useWaitingQuizCount()", () => {
  describe("given the list of what waits, read", () => {
    it("is its total, without asking", () => {
      const load = vi.fn<Load>();
      const { result } = renderHook(() =>
        useWaitingQuizCount(
          { filter: "in-review", outcome: listed(7), isUpdating: false },
          load,
        ),
      );

      expect(result.current).toBe(7);
      expect(load).not.toHaveBeenCalled();
    });
  });

  describe("given the list of what waits, still read or failed", () => {
    it.each<[string, ReviewQueueOutcome | undefined, boolean]>([
      ["being read", undefined, false],
      ["updating", listed(7), true],
      ["failed", { kind: "failed" }, false],
    ])("is not known while %s", (_, outcome, isUpdating) => {
      const { result } = renderHook(() =>
        useWaitingQuizCount(
          { filter: "in-review", outcome, isUpdating },
          vi.fn<Load>(),
        ),
      );

      expect(result.current).toBeUndefined();
    });
  });

  describe("given another filter", () => {
    it("asks the queue once and is its count", async () => {
      const load = vi.fn<Load>().mockResolvedValue(4);
      const { result, rerender } = renderHook(() =>
        useWaitingQuizCount(
          { filter: "approved", outcome: listed(30), isUpdating: false },
          load,
        ),
      );

      await waitFor(() => expect(result.current).toBe(4));
      rerender();
      expect(load).toHaveBeenCalledOnce();
    });

    it("is not known when the count could not be read", async () => {
      const load = vi.fn<Load>().mockResolvedValue(undefined);
      const { result } = renderHook(() =>
        useWaitingQuizCount(
          { filter: "draft", outcome: undefined, isUpdating: false },
          load,
        ),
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
        ({ filter }: { filter: AdminQuizFilter }) =>
          useWaitingQuizCount(
            { filter, outcome: undefined, isUpdating: false },
            load,
          ),
        { initialProps: { filter: "closed" as AdminQuizFilter } },
      );

      rerender({ filter: "in-review" });
      answer?.(9);
      await Promise.resolve();

      expect(signal?.aborted).toBe(true);
      expect(result.current).toBeUndefined();
    });
  });
});
