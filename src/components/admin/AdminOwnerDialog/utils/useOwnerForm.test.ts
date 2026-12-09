import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccount, AdminAccountsOutcome } from "@/types/admin";

import { useOwnerForm } from "./useOwnerForm";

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

const listing = (accounts: AdminAccount[]): AdminAccountsOutcome => ({
  kind: "listed",
  page: { accounts, page: 1, pageSize: 8, totalCount: 1, totalPages: 1 },
});

describe("useOwnerForm()", () => {
  describe("given nothing typed", () => {
    it("holds no search, no choice and no reason", () => {
      const { result } = renderHook(() => useOwnerForm(vi.fn()));

      expect(result.current).toMatchObject({
        search: "",
        results: { kind: "idle" },
        selectedId: undefined,
        reason: "",
      });
    });
  });

  describe("when an account is found and chosen", () => {
    it("holds the choice and the reason", async () => {
      const { result } = renderHook(() =>
        useOwnerForm(() => Promise.resolve(listing([ACCOUNT]))),
      );

      act(() => result.current.setSearch("kowal"));
      await waitFor(() => expect(result.current.results.kind).toBe("listed"), {
        timeout: 2000,
      });
      act(() => result.current.select("acc-1"));
      act(() => result.current.setReason("Prośba autora."));

      expect(result.current.selectedId).toBe("acc-1");
      expect(result.current.reason).toBe("Prośba autora.");
    });
  });

  describe("when a new search no longer finds the chosen account", () => {
    it("drops the choice", async () => {
      const search = vi
        .fn()
        .mockResolvedValueOnce(listing([ACCOUNT]))
        .mockResolvedValueOnce(listing([]));
      const { result } = renderHook(() => useOwnerForm(search));

      act(() => result.current.setSearch("kowal"));
      await waitFor(() => expect(result.current.results.kind).toBe("listed"), {
        timeout: 2000,
      });
      act(() => result.current.select("acc-1"));
      act(() => result.current.setSearch("nowak"));
      await waitFor(() => expect(search).toHaveBeenCalledTimes(2), {
        timeout: 2000,
      });

      expect(result.current.selectedId).toBeUndefined();
    });
  });
});
