import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useRegistration } from "./useRegistration";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/utils/analytics/useTrackEvent", () => ({
  useTrackEvent: () => track,
}));

const VALUES = {
  name: "Ala",
  email: "ala.nowak@example.com",
  password: "a-long-password",
  captchaToken: "token-1",
};

const renderRegistration = (overrides: Partial<AccountClient> = {}) => {
  const value = createSessionValue({ client: createFakeAuthClient(overrides) });
  const hook = renderHook(() => useRegistration(), {
    wrapper: SessionWrapper(value),
  });

  return { ...hook, value };
};

const accepted = {
  register: vi.fn().mockResolvedValue({ kind: "accepted" }),
};

describe("useRegistration", () => {
  beforeEach(() => {
    track.mockClear();
    vi.mocked(sendPosthogEvent).mockClear();
  });

  describe("given an accepted registration", () => {
    it("sends the declarations with the fields, says where the link went and reports it once", async () => {
      const { result, value } = renderRegistration(accepted);

      await act(() => result.current.register(VALUES));

      expect(value.client.register).toHaveBeenCalledWith({
        ...VALUES,
        language: "pl",
        termsVersion: "2026-10-01",
        isAtLeast16: true,
      });
      expect(track).toHaveBeenCalledExactlyOnceWith("sign_up_submitted");
      expect(sendPosthogEvent).not.toHaveBeenCalled();
      expect(result.current.state).toEqual({
        step: "sent",
        email: VALUES.email,
        isResending: false,
      });
    });

    it("sends the link again", async () => {
      const { result, value } = renderRegistration({
        ...accepted,
        resendVerification: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      await act(() => result.current.register(VALUES));
      await act(() => result.current.resend());

      expect(value.client.resendVerification).toHaveBeenCalledWith(
        VALUES.email,
      );
      expect(result.current.state).toMatchObject({ resend: "sent" });
    });

    it("keeps the time to wait when the link was asked for too often", async () => {
      const { result } = renderRegistration({
        ...accepted,
        resendVerification: vi
          .fn()
          .mockResolvedValue({ kind: "rate-limited", retryAfterSeconds: 120 }),
      });

      await act(() => result.current.register(VALUES));
      await act(() => result.current.resend());

      expect(result.current.state).toMatchObject({
        resend: "rate-limited",
        retryAfterSeconds: 120,
      });
    });
  });

  describe("given only fields the form does not have refused", () => {
    it("says the registration failed and resets the captcha", async () => {
      const { result } = renderRegistration({
        register: vi
          .fn()
          .mockResolvedValue({ kind: "invalid", fields: ["captchaToken"] }),
      });

      await act(() => result.current.register(VALUES));

      expect(result.current.state).toMatchObject({
        step: "form",
        isSubmitting: false,
        captchaResetKey: 1,
        error: { kind: "failed" },
      });
      expect(result.current.state).not.toHaveProperty("apiIssues");
    });
  });

  describe("given fields the API refused", () => {
    it("marks them and resets the captcha", async () => {
      const { result } = renderRegistration({
        register: vi
          .fn()
          .mockResolvedValue({ kind: "invalid", fields: ["email"] }),
      });

      await act(() => result.current.register(VALUES));

      expect(result.current.state).toMatchObject({
        step: "form",
        isSubmitting: false,
        captchaResetKey: 1,
        apiIssues: { email: "email-malformed" },
      });
      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "sign_up_failed",
        { reason: "invalid" },
      );
      expect(track).not.toHaveBeenCalled();
    });
  });

  describe.each([
    [{ kind: "captcha-failed" }, { kind: "captcha-failed" }],
    [{ kind: "captcha-unavailable" }, { kind: "captcha-unavailable" }],
    [
      { kind: "terms-outdated", currentTermsVersion: "2027-01-01" },
      { kind: "terms-outdated" },
    ],
    [
      { kind: "rate-limited", retryAfterSeconds: 60 },
      { kind: "rate-limited", retryAfterSeconds: 60 },
    ],
    [{ kind: "failed" }, { kind: "failed" }],
  ])("given the outcome %j", (outcome, error) => {
    it("stays on the form with the reason and a new captcha", async () => {
      const { result } = renderRegistration({
        register: vi.fn().mockResolvedValue(outcome),
      });

      await act(() => result.current.register(VALUES));

      expect(result.current.state).toMatchObject({
        step: "form",
        captchaResetKey: 1,
        error,
      });
    });
  });

  describe("given the captcha cannot be loaded", () => {
    it("says the registration is unavailable", () => {
      const { result } = renderRegistration();

      act(() => result.current.markCaptchaUnavailable());

      expect(result.current.state).toMatchObject({
        error: { kind: "captcha-unavailable" },
      });
    });
  });

  describe("given the client's code cannot be downloaded", () => {
    it("ends the registration as failed", async () => {
      const { result } = renderRegistration({
        register: vi.fn().mockRejectedValue(new Error("offline")),
      });

      await act(() => result.current.register(VALUES));

      expect(result.current.state).toMatchObject({
        step: "form",
        isSubmitting: false,
        error: { kind: "failed" },
      });
    });
  });
});
