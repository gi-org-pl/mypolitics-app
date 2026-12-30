import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccount, AdminAccountOutcome } from "@/types/admin";

import { useQuizOwner } from "./useQuizOwner";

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

const loader = (outcome: AdminAccountOutcome | Error) =>
  vi.fn(async () => {
    if (outcome instanceof Error) throw outcome;

    return outcome;
  });

describe("useQuizOwner()", () => {
  describe("given a quiz with an owner", () => {
    it("is loading, then the account as read", async () => {
      const load = loader({ kind: "read", account: ACCOUNT });
      const { result } = renderHook(() =>
        useQuizOwner({ ownerAccountId: "acc-1" }, load),
      );

      expect(result.current).toEqual({ kind: "loading", accountId: "acc-1" });
      await waitFor(() =>
        expect(result.current).toEqual({ kind: "account", account: ACCOUNT }),
      );
      expect(load).toHaveBeenCalledWith("acc-1", expect.any(AbortSignal));
    });

    it.each([
      ["a refusal", { kind: "forbidden" } as AdminAccountOutcome],
      ["no such account", { kind: "not-found" } as AdminAccountOutcome],
      ["a failure", new Error("network")],
    ])("does not know the account after %s", async (_, outcome) => {
      const { result } = renderHook(() =>
        useQuizOwner({ ownerAccountId: "acc-1" }, loader(outcome)),
      );

      await waitFor(() =>
        expect(result.current).toEqual({ kind: "unknown", accountId: "acc-1" }),
      );
    });

    it("reads the new owner when it changes", async () => {
      const load = loader({ kind: "read", account: ACCOUNT });
      const { result, rerender } = renderHook(
        ({ id }) => useQuizOwner({ ownerAccountId: id }, load),
        { initialProps: { id: "acc-1" } },
      );

      await waitFor(() => expect(result.current?.kind).toBe("account"));
      rerender({ id: "acc-2" });

      expect(result.current).toEqual({ kind: "loading", accountId: "acc-2" });
    });
  });

  describe("given a quiz with no owner", () => {
    it("is none, without asking", () => {
      const load = loader({ kind: "read", account: ACCOUNT });
      const { result } = renderHook(() => useQuizOwner({}, load));

      expect(result.current).toEqual({ kind: "none" });
      expect(load).not.toHaveBeenCalled();
    });
  });

  describe("given no quiz yet", () => {
    it("is nothing", () => {
      const load = loader({ kind: "read", account: ACCOUNT });
      const { result } = renderHook(() => useQuizOwner(undefined, load));

      expect(result.current).toBeUndefined();
      expect(load).not.toHaveBeenCalled();
    });
  });
});
