import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useSignOutEverywhere } from "./useSignOutEverywhere";

const renderAction = (
  signOutEverywhere: AccountClient["signOutEverywhere"],
) => {
  const value = createSessionValue({
    client: createFakeAuthClient({ signOutEverywhere }),
  });
  const rendered = renderHook(() => useSignOutEverywhere(), {
    wrapper: SessionWrapper(value),
  });

  act(() => rendered.result.current.open());

  return { ...rendered, value };
};

describe("useSignOutEverywhere()", () => {
  describe("given the confirmation is opened", () => {
    it("is open, with nothing on the way", () => {
      const { result } = renderAction(vi.fn());

      expect(result.current).toMatchObject({
        isOpen: true,
        isBusy: false,
        error: undefined,
      });
    });
  });

  describe("given the sessions end", () => {
    it.each(["done", "signed-out"])(
      "reads the session again and closes (%s)",
      async (kind) => {
        const signOutEverywhere = vi.fn().mockResolvedValue({ kind });
        const { result, value } = renderAction(signOutEverywhere);

        await act(() => result.current.confirm());

        expect(signOutEverywhere).toHaveBeenCalledOnce();
        expect(value.refresh).toHaveBeenCalledOnce();
        expect(result.current).toMatchObject({ isOpen: false, isBusy: false });
      },
    );
  });

  describe("given the sessions do not end", () => {
    it("stays open and says why", async () => {
      const { result, value } = renderAction(
        vi.fn().mockResolvedValue({ kind: "failed" }),
      );

      await act(() => result.current.confirm());

      expect(value.refresh).not.toHaveBeenCalled();
      expect(result.current).toMatchObject({
        isOpen: true,
        isBusy: false,
        error: "Nie udało się wylogować. Spróbuj jeszcze raz.",
      });
    });

    it("says how long to wait after too many tries, and forgets it when opened again", async () => {
      const { result } = renderAction(
        vi
          .fn()
          .mockResolvedValue({ kind: "rate-limited", retryAfterSeconds: 60 }),
      );

      await act(() => result.current.confirm());
      expect(result.current.error).toBe(
        "Za dużo prób. Spróbuj ponownie za 1 min.",
      );

      act(() => result.current.close());
      act(() => result.current.open());
      expect(result.current.error).toBeUndefined();
    });

    it("fails when the call cannot even be made", async () => {
      const { result } = renderAction(
        vi.fn().mockRejectedValue(new Error("x")),
      );

      await act(() => result.current.confirm());

      expect(result.current.error).toBe(
        "Nie udało się wylogować. Spróbuj jeszcze raz.",
      );
    });
  });

  describe("given a request on the way", () => {
    it("neither closes nor sends again", async () => {
      const signOutEverywhere = vi.fn(
        () => new Promise<never>(() => undefined),
      );
      const { result } = renderAction(signOutEverywhere);

      act(() => {
        void result.current.confirm();
      });
      act(() => result.current.close());
      await act(() => result.current.confirm());

      expect(result.current).toMatchObject({ isOpen: true, isBusy: true });
      expect(signOutEverywhere).toHaveBeenCalledOnce();
    });
  });
});
