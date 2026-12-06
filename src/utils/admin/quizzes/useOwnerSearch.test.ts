import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { OWNER_SEARCH_DELAY_MS } from "@/constants/admin";
import type { AdminAccount, AdminAccountsOutcome } from "@/types/admin";

import { useOwnerSearch } from "./useOwnerSearch";

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "acc-1",
  email: "jan.kowalski@example.com",
  name: "Jan Kowalski",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-10-12",
};

const LISTED: AdminAccountsOutcome = {
  kind: "listed",
  page: {
    accounts: [ACCOUNT],
    page: 1,
    pageSize: 8,
    totalCount: 1,
    totalPages: 1,
  },
};

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const pause = () =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(OWNER_SEARCH_DELAY_MS);
  });

describe("useOwnerSearch()", () => {
  describe("given nothing typed", () => {
    it("is idle and asks for nothing", () => {
      const load = vi.fn();
      const { result } = renderHook(() => useOwnerSearch("  ", load));

      expect(result.current).toEqual({ kind: "idle" });
      expect(load).not.toHaveBeenCalled();
    });
  });

  describe("when the typing pauses", () => {
    it("asks for the trimmed search once and lists the accounts", async () => {
      const load = vi.fn(() => Promise.resolve(LISTED));
      const { result } = renderHook(() => useOwnerSearch(" kowal ", load));

      expect(result.current).toEqual({ kind: "loading" });

      await pause();

      expect(load).toHaveBeenCalledTimes(1);
      expect(load).toHaveBeenCalledWith("kowal", expect.any(AbortSignal));
      expect(result.current).toEqual({ kind: "listed", accounts: [ACCOUNT] });
    });
  });

  describe("when the search changes before the pause", () => {
    it("asks only for the last one", async () => {
      const load = vi.fn(() => Promise.resolve(LISTED));
      const { rerender } = renderHook(
        ({ search }) => useOwnerSearch(search, load),
        { initialProps: { search: "ko" } },
      );

      rerender({ search: "kowal" });
      await pause();

      expect(load).toHaveBeenCalledTimes(1);
      expect(load).toHaveBeenCalledWith("kowal", expect.any(AbortSignal));
    });
  });

  describe("given a search that fails", () => {
    it("says so", async () => {
      const { result } = renderHook(() =>
        useOwnerSearch("kowal", () => Promise.resolve({ kind: "failed" })),
      );

      await pause();

      expect(result.current).toEqual({ kind: "failed" });
    });
  });
});
