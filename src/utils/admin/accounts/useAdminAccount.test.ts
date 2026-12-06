import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { getAdminAccount } from "@/services/admin/client/getAdminAccount";
import type { AdminAccount, AdminAccountState } from "@/types/admin";

import { useAdminAccount } from "./useAdminAccount";

vi.mock("@/services/admin/client/getAdminAccount");

type Loaded = Exclude<AdminAccountState, { kind: "loading" }>;

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: true,
  createdAt: "2026-03-04",
};

const READY: Loaded = { kind: "ready", account: ACCOUNT };

describe("useAdminAccount()", () => {
  describe("while the account is read", () => {
    it("is loading", () => {
      const { result } = renderHook(() =>
        useAdminAccount("a1", () => new Promise(() => {})),
      );

      expect(result.current.state).toEqual({ kind: "loading" });
    });
  });

  describe("given the account", () => {
    it("asks for it and is ready", async () => {
      const load = vi.fn(() => Promise.resolve(READY));
      const { result } = renderHook(() => useAdminAccount("a1", load));

      await waitFor(() => expect(result.current.state).toEqual(READY));
      expect(load).toHaveBeenCalledWith("a1", expect.any(AbortSignal));
    });
  });

  describe("when a step answered with the account", () => {
    it("puts it in place, but not one of another account", async () => {
      const { result } = renderHook(() =>
        useAdminAccount("a1", () => Promise.resolve(READY)),
      );
      const suspended = { ...ACCOUNT, status: "SUSPENDED" as const };

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.apply(suspended));
      act(() => result.current.apply({ ...ACCOUNT, id: "a2" }));

      expect(result.current.state).toEqual({
        kind: "ready",
        account: suspended,
      });
    });
  });

  describe("when the account is refreshed", () => {
    it("keeps the one shown until the new one comes", async () => {
      let answer: (state: Loaded) => void = () => undefined;
      const load = vi
        .fn<(id: string, signal: AbortSignal) => Promise<Loaded>>()
        .mockResolvedValueOnce(READY)
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              answer = resolve;
            }),
        );
      const { result } = renderHook(() => useAdminAccount("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.refresh());

      expect(result.current.state).toEqual(READY);

      await act(async () =>
        answer({ kind: "ready", account: { ...ACCOUNT, mfaEnabled: false } }),
      );

      expect(result.current.state).toMatchObject({
        account: { mfaEnabled: false },
      });
    });
  });

  describe.each([
    [{ kind: "read", account: ACCOUNT }, READY],
    [{ kind: "not-found" }, { kind: "not-found" }],
    [
      { kind: "google-required" },
      { kind: "failed", refusal: "google-required" },
    ],
    [{ kind: "failed" }, { kind: "failed", refusal: undefined }],
  ] as const)("given the API answers %o", (outcome, state) => {
    it("reads the account from the API as such", async () => {
      vi.mocked(getAdminAccount).mockResolvedValue(outcome);

      const { result } = renderHook(() => useAdminAccount("a1"));

      await waitFor(() => expect(result.current.state).toEqual(state));
      expect(getAdminAccount).toHaveBeenCalledWith(
        expect.anything(),
        "a1",
        expect.any(AbortSignal),
      );
    });
  });

  describe("when a failed reading is retried", () => {
    it("reads it again", async () => {
      const load = vi
        .fn<(id: string, signal: AbortSignal) => Promise<Loaded>>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValueOnce(READY);
      const { result } = renderHook(() => useAdminAccount("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("failed"));
      act(() => result.current.reload());

      await waitFor(() => expect(result.current.state).toEqual(READY));
    });
  });
});
