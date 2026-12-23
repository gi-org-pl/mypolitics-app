import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { usePasswordReset } from "./usePasswordReset";

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/utils/analytics/useTrackEvent", () => ({
  useTrackEvent: () => track,
}));

const renderReset = (
  token: string | undefined,
  overrides: Partial<AccountClient> = {},
) => {
  const value = createSessionValue({ client: createFakeAuthClient(overrides) });
  const hook = renderHook(() => usePasswordReset(token), {
    wrapper: SessionWrapper(value),
  });

  return { ...hook, value };
};

describe("usePasswordReset", () => {
  beforeEach(() => {
    track.mockClear();
  });

  describe("given no token", () => {
    it("asks for the address and says a message went out", async () => {
      const { result, value } = renderReset(undefined, {
        requestPasswordReset: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      expect(result.current.state).toEqual({
        step: "request",
        isExpired: false,
        isSubmitting: false,
      });

      await act(() => result.current.requestLink("ala@example.com"));

      expect(value.client.requestPasswordReset).toHaveBeenCalledWith(
        "ala@example.com",
      );
      expect(result.current.state).toEqual({
        step: "sent",
        email: "ala@example.com",
        isResending: false,
      });
    });

    it("keeps a refused request on the form", async () => {
      const { result } = renderReset(undefined);

      await act(() => result.current.requestLink("ala@example.com"));

      expect(result.current.state).toEqual({
        step: "request",
        isExpired: false,
        isSubmitting: false,
        failure: { kind: "failed" },
      });
    });

    it("sends the message again, and says when it was asked for too often", async () => {
      const requestPasswordReset = vi
        .fn()
        .mockResolvedValueOnce({ kind: "accepted" })
        .mockResolvedValueOnce({ kind: "rate-limited", retryAfterSeconds: 90 });
      const { result } = renderReset(undefined, { requestPasswordReset });

      await act(() => result.current.requestLink("ala@example.com"));
      await act(() => result.current.resend());

      expect(result.current.state).toMatchObject({
        step: "sent",
        resend: "rate-limited",
        retryAfterSeconds: 90,
      });
    });
  });

  describe("given a token", () => {
    it("sets the new password with it", async () => {
      const { result, value } = renderReset("t-1", {
        confirmPasswordReset: vi.fn().mockResolvedValue({ kind: "done" }),
      });

      await act(() => result.current.setPassword("a-long-password"));

      expect(value.client.confirmPasswordReset).toHaveBeenCalledWith({
        token: "t-1",
        password: "a-long-password",
      });
      expect(result.current.state).toEqual({ step: "done" });
      expect(track).toHaveBeenCalledExactlyOnceWith("password_reset_completed");
      expect(value.refresh).toHaveBeenCalledOnce();
    });

    it("asks for the address again when the link no longer works", async () => {
      const { result } = renderReset("t-1", {
        confirmPasswordReset: vi
          .fn()
          .mockResolvedValue({ kind: "invalid-token" }),
      });

      await act(() => result.current.setPassword("a-long-password"));

      expect(result.current.state).toEqual({
        step: "request",
        isExpired: true,
        isSubmitting: false,
      });
    });

    it("keeps a failed request on the password step", async () => {
      const { result, value } = renderReset("t-1");

      await act(() => result.current.setPassword("a-long-password"));

      expect(result.current.state).toEqual({
        step: "password",
        isSubmitting: false,
        failure: { kind: "failed" },
      });
      expect(track).not.toHaveBeenCalled();
      expect(value.refresh).not.toHaveBeenCalled();
    });
  });

  describe("given the client's code cannot be downloaded", () => {
    it("keeps the password step with a failed request", async () => {
      const { result } = renderReset("t-1", {
        confirmPasswordReset: vi.fn().mockRejectedValue(new Error("offline")),
      });

      await act(() => result.current.setPassword("a-long-password"));

      expect(result.current.state).toEqual({
        step: "password",
        isSubmitting: false,
        failure: { kind: "failed" },
      });
    });
  });
});
