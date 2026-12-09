import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useEmailVerification } from "./useEmailVerification";

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/utils/analytics/useTrackEvent", () => ({
  useTrackEvent: () => track,
}));

const renderVerification = (
  token: string | undefined,
  overrides: Partial<AccountClient> = {},
) => {
  const value = createSessionValue({ client: createFakeAuthClient(overrides) });
  const hook = renderHook(() => useEmailVerification(token), {
    wrapper: SessionWrapper(value),
  });

  return { ...hook, value };
};

describe("useEmailVerification", () => {
  beforeEach(() => {
    track.mockClear();
  });

  describe("given a link with a token", () => {
    it("asks for the password first", () => {
      const { result } = renderVerification("t-1");

      expect(result.current.state).toEqual({
        step: "password",
        isSubmitting: false,
      });
    });

    it("confirms the address with the token and the password", async () => {
      const { result, value } = renderVerification("t-1", {
        verifyEmail: vi.fn().mockResolvedValue({ kind: "done" }),
      });

      await act(() => result.current.confirm("a-long-password"));

      expect(value.client.verifyEmail).toHaveBeenCalledWith({
        token: "t-1",
        password: "a-long-password",
      });
      expect(result.current.state).toEqual({ step: "done" });
      expect(track).toHaveBeenCalledExactlyOnceWith("email_verified");
    });

    it("asks for a new link when the token no longer works", async () => {
      const { result } = renderVerification("t-1", {
        verifyEmail: vi.fn().mockResolvedValue({ kind: "invalid-token" }),
      });

      await act(() => result.current.confirm("a-long-password"));

      expect(result.current.state).toEqual({
        step: "expired",
        isSubmitting: false,
      });
    });

    it("keeps a failed request on the password step", async () => {
      const { result } = renderVerification("t-1");

      await act(() => result.current.confirm("a-long-password"));

      expect(result.current.state).toEqual({
        step: "password",
        isSubmitting: false,
        failure: { kind: "failed" },
      });
      expect(track).not.toHaveBeenCalled();
    });
  });

  describe("given a link without a token", () => {
    it("asks for a new link, and says where it went", async () => {
      const { result, value } = renderVerification(undefined, {
        resendVerification: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      expect(result.current.state.step).toBe("expired");

      await act(() => result.current.requestLink("ala@example.com"));

      expect(value.client.resendVerification).toHaveBeenCalledWith(
        "ala@example.com",
      );
      expect(result.current.state).toEqual({
        step: "sent",
        email: "ala@example.com",
        isResending: false,
      });
    });

    it("keeps a refused request on the form", async () => {
      const { result } = renderVerification(undefined, {
        resendVerification: vi
          .fn()
          .mockResolvedValue({ kind: "rate-limited", retryAfterSeconds: 60 }),
      });

      await act(() => result.current.requestLink("ala@example.com"));

      expect(result.current.state).toEqual({
        step: "expired",
        isSubmitting: false,
        failure: { kind: "rate-limited", retryAfterSeconds: 60 },
      });
    });
  });

  describe("given a new link sent", () => {
    it("sends it again", async () => {
      const { result } = renderVerification(undefined, {
        resendVerification: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      await act(() => result.current.requestLink("ala@example.com"));
      await act(() => result.current.resend());

      expect(result.current.state).toMatchObject({
        step: "sent",
        resend: "sent",
      });
    });
  });

  describe("given the client's code cannot be downloaded", () => {
    it("keeps the password step with a failed request", async () => {
      const { result } = renderVerification("t-1", {
        verifyEmail: vi.fn().mockRejectedValue(new Error("offline")),
      });

      await act(() => result.current.confirm("a-long-password"));

      expect(result.current.state).toEqual({
        step: "password",
        isSubmitting: false,
        failure: { kind: "failed" },
      });
    });
  });
});
