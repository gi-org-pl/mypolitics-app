import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccount, AdminAccountsOutcome } from "@/types/admin";

import { useLastAccountPage } from "./useLastAccountPage";

const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-03-04",
};

const listed = (
  page: number,
  totalPages: number,
  accounts: AdminAccount[] = [],
): AdminAccountsOutcome => ({
  kind: "listed",
  page: {
    accounts,
    page,
    pageSize: 20,
    totalCount: totalPages * 20,
    totalPages,
  },
});

describe("useLastAccountPage()", () => {
  describe("given an empty page past the last one", () => {
    it("moves to the last page", () => {
      const onPage = vi.fn();

      renderHook(() => useLastAccountPage(listed(99, 3), 99, onPage));

      expect(onPage).toHaveBeenCalledWith(3);
    });
  });

  describe("given an empty page past the end of a list with no accounts", () => {
    it("moves to the first page", () => {
      const onPage = vi.fn();

      renderHook(() => useLastAccountPage(listed(4, 0), 4, onPage));

      expect(onPage).toHaveBeenCalledWith(1);
    });
  });

  describe("given a page with accounts", () => {
    it("stays", () => {
      const onPage = vi.fn();

      renderHook(() => useLastAccountPage(listed(2, 3, [ACCOUNT]), 2, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });

  describe("given an empty first page", () => {
    it("stays", () => {
      const onPage = vi.fn();

      renderHook(() => useLastAccountPage(listed(1, 0), 1, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });

  describe("given an empty page within the list", () => {
    it("stays, so the same address is not asked for again", () => {
      const onPage = vi.fn();

      renderHook(() => useLastAccountPage(listed(2, 2), 2, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });

  describe("given the reading of another page, still shown while this one is read", () => {
    it("waits", () => {
      const onPage = vi.fn();

      renderHook(() => useLastAccountPage(listed(99, 3), 3, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });

  describe("given a failure or nothing read yet", () => {
    it("stays", () => {
      const onPage = vi.fn();

      renderHook(() => useLastAccountPage({ kind: "failed" }, 5, onPage));
      renderHook(() => useLastAccountPage(undefined, 5, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });
});
