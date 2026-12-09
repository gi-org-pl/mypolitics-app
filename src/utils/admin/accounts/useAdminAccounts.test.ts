import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type {
  AdminAccountFilters,
  AdminAccountQuery,
  AdminAccountsOutcome,
} from "@/types/admin";

import { useAdminAccounts } from "./useAdminAccounts";

type Load = (
  query: AdminAccountQuery,
  signal: AbortSignal,
) => Promise<AdminAccountsOutcome>;

const FIRST: AdminAccountFilters = { search: "", page: 1 };

// A page of one fictional account.
const listed = (page: number): AdminAccountsOutcome => ({
  kind: "listed",
  page: {
    accounts: [
      {
        id: `account-${page}`,
        email: `osoba${page}@example.com`,
        roles: ["CREATOR"],
        status: "ACTIVE",
        emailVerified: true,
        mfaEnabled: false,
        createdAt: "2026-10-12",
      },
    ],
    page,
    pageSize: 20,
    totalCount: 21,
    totalPages: 2,
  },
});

const setup = (load: Load, filters = FIRST) =>
  renderHook(
    (current: AdminAccountFilters) => useAdminAccounts(current, load),
    { initialProps: filters },
  );

afterEach(() => {
  vi.useRealTimers();
});

describe("useAdminAccounts()", () => {
  describe("while the first page is read", () => {
    it("has no outcome", () => {
      const { result } = setup(() => new Promise(() => {}));

      expect(result.current.outcome).toBeUndefined();
      expect(result.current.isUpdating).toBe(false);
    });
  });

  describe("given filters", () => {
    it("asks for their page, the search trimmed, 20 accounts at a time", async () => {
      const load = vi.fn<Load>().mockResolvedValue(listed(2));
      const { result } = setup(load, {
        search: " nowak ",
        status: "SUSPENDED",
        role: "ADMIN",
        page: 2,
      });

      await waitFor(() => expect(result.current.outcome).toEqual(listed(2)));
      expect(load).toHaveBeenCalledWith(
        {
          page: 2,
          pageSize: 20,
          search: "nowak",
          status: "SUSPENDED",
          role: "ADMIN",
        },
        expect.any(AbortSignal),
      );
    });
  });

  describe("when another page is asked for", () => {
    it("keeps the last list, marked as updating, until the page comes", async () => {
      let answer: (outcome: AdminAccountsOutcome) => void = () => {};
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce(listed(1))
        .mockReturnValueOnce(
          new Promise((resolve) => {
            answer = resolve;
          }),
        );
      const { result, rerender } = setup(load);

      await waitFor(() => expect(result.current.outcome).toEqual(listed(1)));
      rerender({ search: "", page: 2 });

      expect(result.current.outcome).toEqual(listed(1));
      expect(result.current.isUpdating).toBe(true);

      await act(async () => answer(listed(2)));

      expect(result.current.outcome).toEqual(listed(2));
      expect(result.current.isUpdating).toBe(false);
    });
  });

  describe("when a search is typed", () => {
    it("waits for typing to pause and asks once", async () => {
      vi.useFakeTimers();
      const load = vi.fn<Load>().mockResolvedValue(listed(1));
      const { rerender } = setup(load);

      await act(async () => vi.runAllTimers());
      rerender({ search: "no", page: 1 });
      await act(async () => vi.advanceTimersByTime(100));
      rerender({ search: "nowak", page: 1 });
      await act(async () => vi.advanceTimersByTime(299));

      expect(load).toHaveBeenCalledTimes(1);

      await act(async () => vi.advanceTimersByTime(1));

      expect(load).toHaveBeenCalledTimes(2);
      expect(load).toHaveBeenLastCalledWith(
        expect.objectContaining({ search: "nowak" }),
        expect.any(AbortSignal),
      );
    });
  });

  describe("when the reading failed and is retried", () => {
    it("has no outcome until it is read again", async () => {
      let answer: (outcome: AdminAccountsOutcome) => void = () => {};
      const load = vi
        .fn<Load>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockReturnValueOnce(
          new Promise((resolve) => {
            answer = resolve;
          }),
        );
      const { result } = setup(load);

      await waitFor(() =>
        expect(result.current.outcome).toEqual({ kind: "failed" }),
      );
      act(() => result.current.retry());

      expect(result.current.outcome).toBeUndefined();

      await act(async () => answer(listed(1)));

      expect(result.current.outcome).toEqual(listed(1));
      expect(load).toHaveBeenCalledTimes(2);
    });
  });

  describe("when the component goes away", () => {
    it("cancels the reading", async () => {
      let signal: AbortSignal | undefined;
      const load = vi.fn<Load>((_, received) => {
        signal = received;

        return Promise.resolve(listed(1));
      });
      const { unmount } = setup(load);

      await waitFor(() => expect(load).toHaveBeenCalled());
      unmount();

      expect(signal?.aborted).toBe(true);
    });
  });
});
