import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AccountClient, AuthSessionValue } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useAccountUpdate } from "./useAccountUpdate";

const renderUpdate = (updateAccount: AccountClient["updateAccount"]) => {
  const value: AuthSessionValue = createSessionValue({
    client: createFakeAuthClient({ updateAccount }),
  });
  const { result } = renderHook(() => useAccountUpdate(), {
    wrapper: SessionWrapper(value),
  });

  return { update: result.current, value };
};

describe("useAccountUpdate()", () => {
  describe("given the API saves the change", () => {
    it("sends it and makes the answered account the session's", async () => {
      const account = createAuthAccount({ name: "Ola" });
      const updateAccount = vi
        .fn()
        .mockResolvedValue({ kind: "done", account });
      const { update, value } = renderUpdate(updateAccount);

      const outcome = await act(() => update({ name: "Ola" }));

      expect(updateAccount).toHaveBeenCalledWith({ name: "Ola" });
      expect(value.setSignedIn).toHaveBeenCalledWith(account);
      expect(outcome).toEqual({ kind: "done", account });
    });
  });

  describe("given the session ended in the meantime", () => {
    it("reads the session again", async () => {
      const { update, value } = renderUpdate(
        vi.fn().mockResolvedValue({ kind: "signed-out" }),
      );

      await act(() => update({ language: "en" }));

      expect(value.refresh).toHaveBeenCalledOnce();
      expect(value.setSignedIn).not.toHaveBeenCalled();
    });
  });

  describe("given the call cannot even be made", () => {
    it("fails instead of rejecting", async () => {
      const { update, value } = renderUpdate(
        vi.fn().mockRejectedValue(new Error("chunk")),
      );

      await expect(act(() => update({ name: "Ola" }))).resolves.toEqual({
        kind: "failed",
      });
      expect(value.refresh).not.toHaveBeenCalled();
    });
  });
});
