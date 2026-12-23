import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AuthSessionValue } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useTermsAcceptance } from "./useTermsAcceptance";

const renderAcceptance = (overrides: Partial<AuthSessionValue> = {}) => {
  const value = createSessionValue(overrides);
  const hook = renderHook(() => useTermsAcceptance(), {
    wrapper: SessionWrapper(value),
  });

  return { ...hook, value };
};

describe("useTermsAcceptance", () => {
  describe("when the terms are accepted", () => {
    it("sends the app's version and reads the session again", async () => {
      const { result, value } = renderAcceptance({
        client: createFakeAuthClient({
          acceptTerms: vi.fn().mockResolvedValue({ kind: "done" }),
        }),
      });

      await act(() => result.current.accept());

      expect(value.client.acceptTerms).toHaveBeenCalledWith("2026-10-01");
      expect(value.refresh).toHaveBeenCalledOnce();
      expect(result.current.error).toBeUndefined();
      expect(result.current.isBusy).toBe(false);
    });
  });

  describe("given the session read again still says the terms are outdated", () => {
    it("says it did not work instead of staying as it was", async () => {
      const { result, value } = renderAcceptance({
        session: {
          status: "signed-in",
          account: createAuthAccount({ termsUpToDate: false }),
        },
        client: createFakeAuthClient({
          acceptTerms: vi.fn().mockResolvedValue({ kind: "done" }),
        }),
      });

      await act(() => result.current.accept());

      expect(value.refresh).toHaveBeenCalledOnce();
      expect(result.current.error).toBe("failed");
      expect(result.current.isBusy).toBe(false);
    });
  });

  describe("given a session that has ended", () => {
    it("reads the session again, without an error", async () => {
      const { result, value } = renderAcceptance({
        client: createFakeAuthClient({
          acceptTerms: vi.fn().mockResolvedValue({ kind: "signed-out" }),
        }),
      });

      await act(() => result.current.accept());

      expect(value.refresh).toHaveBeenCalledOnce();
      expect(result.current.error).toBeUndefined();
      expect(result.current.isBusy).toBe(false);
    });
  });

  describe("given a version the API no longer holds as current", () => {
    it("asks for a reload", async () => {
      const { result, value } = renderAcceptance({
        client: createFakeAuthClient({
          acceptTerms: vi.fn().mockResolvedValue({ kind: "terms-outdated" }),
        }),
      });

      await act(() => result.current.accept());

      expect(result.current.error).toBe("terms-outdated");
      expect(value.refresh).not.toHaveBeenCalled();
    });
  });

  describe("given a failed request", () => {
    it("keeps the dialog with an error", async () => {
      const { result } = renderAcceptance();

      await act(() => result.current.accept());

      expect(result.current.error).toBe("failed");
    });
  });

  describe("when the person signs out instead", () => {
    it("ends the session", async () => {
      const { result, value } = renderAcceptance();

      await act(() => result.current.leave());

      expect(value.signOut).toHaveBeenCalledOnce();
      expect(result.current.error).toBeUndefined();
    });

    it("says it failed when the session could not be ended", async () => {
      const { result } = renderAcceptance({
        signOut: vi.fn().mockResolvedValue(false),
      });

      await act(() => result.current.leave());

      expect(result.current.error).toBe("failed");
    });
  });

  describe("given the client's code cannot be downloaded", () => {
    it("keeps the dialog with an error", async () => {
      const { result } = renderAcceptance({
        client: createFakeAuthClient({
          acceptTerms: vi.fn().mockRejectedValue(new Error("offline")),
        }),
      });

      await act(() => result.current.accept());

      expect(result.current.error).toBe("failed");
      expect(result.current.isBusy).toBe(false);
    });
  });
});
