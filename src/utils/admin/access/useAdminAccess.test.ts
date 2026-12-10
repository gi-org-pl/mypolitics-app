import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { Account } from "@/types/auth";

import { useAdminAccess } from "./useAdminAccess";

const ADMIN: Account = {
  ...ACCOUNT,
  roles: ["CREATOR", "ADMIN"],
  signedInWith: "google",
};

const never = () => new Promise<Account | null>(() => {});
const admin = () => Promise.resolve(ADMIN);

describe("useAdminAccess()", () => {
  describe("while the session is read", () => {
    it("is loading", () => {
      const { result } = renderHook(() => useAdminAccess(never));

      expect(result.current.access).toEqual({ status: "loading" });
    });
  });

  describe("given an admin with Google", () => {
    it("is granted", async () => {
      const { result } = renderHook(() => useAdminAccess(admin));

      await waitFor(() =>
        expect(result.current.access).toEqual({
          status: "granted",
          account: ADMIN,
        }),
      );
    });
  });

  describe("given a session that cannot be read", () => {
    it("fails, and a retry reads it again", async () => {
      const load = vi
        .fn<() => Promise<Account | null>>()
        .mockRejectedValueOnce(new Error("down"))
        .mockResolvedValueOnce(null);
      const { result } = renderHook(() => useAdminAccess(load));

      await waitFor(() =>
        expect(result.current.access).toEqual({ status: "failed" }),
      );

      act(() => result.current.retry());
      expect(result.current.access).toEqual({ status: "loading" });

      await waitFor(() =>
        expect(result.current.access).toEqual({ status: "signed-out" }),
      );
      expect(load).toHaveBeenCalledTimes(2);
    });
  });

  describe("when a later request of the panel is refused", () => {
    it.each(["signed-out", "forbidden", "google-required"] as const)(
      "takes the access away as %s",
      async (refusal) => {
        const { result } = renderHook(() => useAdminAccess(admin));

        await waitFor(() =>
          expect(result.current.access.status).toBe("granted"),
        );
        act(() => result.current.refuse(refusal));

        expect(result.current.access).toEqual({ status: refusal });
      },
    );
  });

  describe("given an answer after the component is gone", () => {
    it("is ignored", async () => {
      let settle: (account: Account | null) => void = () => {};
      const load = () =>
        new Promise<Account | null>((resolve) => {
          settle = resolve;
        });
      const { result, unmount } = renderHook(() => useAdminAccess(load));

      unmount();
      settle(ADMIN);
      await Promise.resolve();

      expect(result.current.access).toEqual({ status: "loading" });
    });
  });
});
