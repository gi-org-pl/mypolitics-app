import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type {
  AccountAuditEntry,
  AdminAccountHistoryState,
} from "@/types/admin";
import { readAdminAccountHistory } from "@/utils/admin/accounts/readAdminAccountHistory";

import { useAdminAccountHistory } from "./useAdminAccountHistory";

vi.mock("@/utils/admin/accounts/readAdminAccountHistory");

type Loaded = Exclude<AdminAccountHistoryState, { kind: "loading" }>;
type Loader = (
  id: string,
  page: number,
  signal: AbortSignal,
) => Promise<Loaded>;

const SUSPENDED: AccountAuditEntry = {
  id: "e1",
  action: "SUSPENDED",
  actorAccountId: "admin",
  targetAccountId: "a1",
  reason: "Spam w tytułach quizów.",
  createdAt: "2026-12-05T13:03:00.000Z",
};

const ready = (page: number, entries: AccountAuditEntry[] = []): Loaded => ({
  kind: "ready",
  history: { entries, page, totalPages: 3, names: {}, titles: {} },
});

const answeringPages = () =>
  vi.fn<Loader>(async (_, page) =>
    ready(page, page === 1 ? [SUSPENDED] : [{ ...SUSPENDED, id: `p${page}` }]),
  );

describe("useAdminAccountHistory()", () => {
  describe("while the first page is read", () => {
    it("is loading, without a suspension", () => {
      const { result } = renderHook(() =>
        useAdminAccountHistory("a1", () => new Promise(() => {})),
      );

      expect(result.current.state).toEqual({ kind: "loading" });
      expect(result.current.suspension).toBeUndefined();
    });
  });

  describe("given the first page", () => {
    it("asks for it, is ready and names the last suspension", async () => {
      const load = answeringPages();
      const { result } = renderHook(() => useAdminAccountHistory("a1", load));

      await waitFor(() =>
        expect(result.current.state).toEqual(ready(1, [SUSPENDED])),
      );
      expect(load).toHaveBeenCalledWith("a1", 1, expect.any(AbortSignal));
      expect(result.current.suspension).toEqual({
        reason: "Spam w tytułach quizów.",
        createdAt: "2026-12-05T13:03:00.000Z",
      });
    });
  });

  describe("when another page is chosen", () => {
    it("reads it and keeps the suspension of the first page", async () => {
      const load = answeringPages();
      const { result } = renderHook(() => useAdminAccountHistory("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.setPage(2));

      expect(result.current.state).toEqual({ kind: "loading" });

      await waitFor(() =>
        expect(result.current.state).toMatchObject({ history: { page: 2 } }),
      );
      expect(result.current.suspension?.reason).toBe("Spam w tytułach quizów.");
    });
  });

  describe("when a failed page is retried", () => {
    it("reads the same page again", async () => {
      const load = vi
        .fn<Loader>()
        .mockResolvedValueOnce(ready(1))
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValueOnce(ready(2));
      const { result } = renderHook(() => useAdminAccountHistory("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.setPage(2));
      await waitFor(() => expect(result.current.state.kind).toBe("failed"));
      act(() => result.current.retry());

      await waitFor(() =>
        expect(result.current.state).toMatchObject({ history: { page: 2 } }),
      );
      expect(load.mock.calls.map(([, page]) => page)).toEqual([1, 2, 2]);
    });
  });

  describe("when a step reloads the history", () => {
    it("starts over from the first page", async () => {
      const load = answeringPages();
      const { result } = renderHook(() => useAdminAccountHistory("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.setPage(3));
      await waitFor(() =>
        expect(result.current.state).toMatchObject({ history: { page: 3 } }),
      );
      act(() => result.current.reload());

      await waitFor(() =>
        expect(result.current.state).toMatchObject({ history: { page: 1 } }),
      );
      expect(load.mock.calls.map(([, page]) => page)).toEqual([1, 3, 1]);
    });
  });

  describe("given another account", () => {
    it("starts from its first page, without the suspension of the last one", async () => {
      const load = answeringPages();
      const { result, rerender } = renderHook(
        ({ id }) => useAdminAccountHistory(id, load),
        { initialProps: { id: "a1" } },
      );

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.setPage(2));
      await waitFor(() =>
        expect(result.current.state).toMatchObject({ history: { page: 2 } }),
      );
      rerender({ id: "a2" });

      expect(result.current.suspension).toBeUndefined();
      await waitFor(() =>
        expect(load).toHaveBeenLastCalledWith("a2", 1, expect.any(AbortSignal)),
      );
    });
  });

  describe("without a loader of its own", () => {
    it("reads the history from the API", async () => {
      vi.mocked(readAdminAccountHistory).mockResolvedValue(ready(1));

      const { result } = renderHook(() => useAdminAccountHistory("a1"));

      await waitFor(() => expect(result.current.state).toEqual(ready(1)));
      expect(readAdminAccountHistory).toHaveBeenCalledWith(
        expect.anything(),
        "a1",
        1,
        expect.any(AbortSignal),
      );
    });
  });
});
