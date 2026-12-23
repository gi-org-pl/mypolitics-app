import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AuthSessionValue } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useConfirmedSession } from "./useConfirmedSession";

const ACCOUNT = createAuthAccount();

const renderConfirmed = (value: AuthSessionValue) =>
  renderHook(() => useConfirmedSession(), { wrapper: SessionWrapper(value) });

describe("useConfirmedSession()", () => {
  describe("given a session the app already holds", () => {
    it("is unknown until the session is read again, once", async () => {
      let answer = (): void => undefined;
      const value = createSessionValue({
        session: { status: "signed-in", account: ACCOUNT },
        refresh: vi.fn(
          () =>
            new Promise<void>((resolve) => {
              answer = resolve;
            }),
        ),
      });
      const { result, rerender } = renderConfirmed(value);

      expect(result.current).toEqual({ status: "unknown" });

      await act(async () => answer());
      rerender();

      expect(result.current).toEqual({ status: "signed-in", account: ACCOUNT });
      expect(value.refresh).toHaveBeenCalledOnce();
    });
  });

  describe.each(["signed-out", "unknown"] as const)(
    "given a session that is %s",
    (status) => {
      it("gives it at once, without asking", () => {
        const value = createSessionValue({ session: { status } });
        const { result } = renderConfirmed(value);

        expect(result.current).toEqual({ status });
        expect(value.refresh).not.toHaveBeenCalled();
      });
    },
  );
});
