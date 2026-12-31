import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { usePasswordSignIn } from "./usePasswordSignIn";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const { track } = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("@/utils/analytics/useTrackEvent", () => ({
  useTrackEvent: () => track,
}));

const CREDENTIALS = { email: "ala.nowak@example.com", password: "sekret" };

const renderSignIn = (overrides: Partial<AccountClient> = {}) => {
  const value = createSessionValue({ client: createFakeAuthClient(overrides) });
  const hook = renderHook(() => usePasswordSignIn(), {
    wrapper: SessionWrapper(value),
  });

  return { ...hook, value };
};

const toMfa = async (overrides: Partial<AccountClient> = {}) => {
  const rendered = renderSignIn({
    signInWithPassword: vi
      .fn()
      .mockResolvedValue({ kind: "mfa-required", challenge: "ch-1" }),
    ...overrides,
  });
  await act(() => rendered.result.current.signIn(CREDENTIALS));

  return rendered;
};

describe("usePasswordSignIn", () => {
  beforeEach(() => {
    track.mockClear();
    vi.mocked(sendPosthogEvent).mockClear();
  });

  describe("given a password that works", () => {
    it("hands the account to the session and reports the sign-in once", async () => {
      const account = createAuthAccount({ signedInWith: "password" });
      const { result, value } = renderSignIn({
        signInWithPassword: vi
          .fn()
          .mockResolvedValue({ kind: "signed-in", account }),
      });

      await act(() => result.current.signIn(CREDENTIALS));

      expect(value.client.signInWithPassword).toHaveBeenCalledWith(CREDENTIALS);
      expect(value.setSignedIn).toHaveBeenCalledWith(account);
      expect(track).toHaveBeenCalledExactlyOnceWith("sign_in_complete", {
        method: "password",
      });
      expect(sendPosthogEvent).not.toHaveBeenCalled();
    });
  });

  describe("given a password that does not match", () => {
    it("says so on the card", async () => {
      const { result } = renderSignIn({
        signInWithPassword: vi
          .fn()
          .mockResolvedValue({ kind: "invalid-credentials" }),
      });

      await act(() => result.current.signIn(CREDENTIALS));

      expect(result.current.state).toMatchObject({
        step: "form",
        isSubmitting: false,
        hasTried: true,
        error: { kind: "invalid-credentials" },
      });
      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "sign_in_failed",
        { method: "password", reason: "invalid-credentials" },
      );
      expect(track).not.toHaveBeenCalled();
    });
  });

  describe("given too many tries", () => {
    it("keeps the time to wait", async () => {
      const { result } = renderSignIn({
        signInWithPassword: vi
          .fn()
          .mockResolvedValue({ kind: "rate-limited", retryAfterSeconds: 90 }),
      });

      await act(() => result.current.signIn(CREDENTIALS));

      expect(result.current.state).toMatchObject({
        error: { kind: "rate-limited", retryAfterSeconds: 90 },
      });
    });
  });

  describe("given an address not confirmed yet", () => {
    const notVerified = {
      signInWithPassword: vi
        .fn()
        .mockResolvedValue({ kind: "email-not-verified" }),
    };

    it("keeps the address for a new link", async () => {
      const { result } = renderSignIn(notVerified);

      await act(() => result.current.signIn(CREDENTIALS));

      expect(result.current.state).toMatchObject({
        error: { kind: "email-not-verified", email: CREDENTIALS.email },
      });
    });

    it("sends a new link and says where it went", async () => {
      const { result, value } = renderSignIn({
        ...notVerified,
        resendVerification: vi.fn().mockResolvedValue({ kind: "accepted" }),
      });

      await act(() => result.current.signIn(CREDENTIALS));
      await act(() => result.current.resendLink());

      expect(value.client.resendVerification).toHaveBeenCalledWith(
        CREDENTIALS.email,
      );
      expect(result.current.state).toMatchObject({
        step: "form",
        sentTo: CREDENTIALS.email,
      });
      expect(
        result.current.state.step === "form" && result.current.state.error,
      ).toBeFalsy();
    });

    it("says to wait when the link was asked for too often", async () => {
      const { result } = renderSignIn({
        ...notVerified,
        resendVerification: vi
          .fn()
          .mockResolvedValue({ kind: "rate-limited", retryAfterSeconds: 60 }),
      });

      await act(() => result.current.signIn(CREDENTIALS));
      await act(() => result.current.resendLink());

      expect(result.current.state).toMatchObject({
        error: { kind: "rate-limited", retryAfterSeconds: 60 },
      });
    });

    it("says it failed when the link could not be sent", async () => {
      const { result } = renderSignIn(notVerified);

      await act(() => result.current.signIn(CREDENTIALS));
      await act(() => result.current.resendLink());

      expect(result.current.state).toMatchObject({ error: { kind: "failed" } });
    });
  });

  describe("given no error to resend for", () => {
    it("sends nothing", async () => {
      const { result, value } = renderSignIn();

      await act(() => result.current.resendLink());

      expect(value.client.resendVerification).not.toHaveBeenCalled();
    });
  });

  describe("given an account with two-step sign-in", () => {
    it("opens the code step for the app's code", async () => {
      const { result } = await toMfa();

      expect(result.current.state).toMatchObject({
        step: "mfa",
        challenge: "ch-1",
        method: "app",
        wrongCodes: 0,
      });
    });

    it("signs in with the right code and reports the sign-in once", async () => {
      const account = createAuthAccount({ signedInWith: "password" });
      const { result, value } = await toMfa({
        completeMfaSignIn: vi
          .fn()
          .mockResolvedValue({ kind: "signed-in", account }),
      });

      await act(() => result.current.submitCode({ code: "123456" }));

      expect(value.client.completeMfaSignIn).toHaveBeenCalledWith("ch-1", {
        code: "123456",
      });
      expect(value.setSignedIn).toHaveBeenCalledWith(account);
      expect(track).toHaveBeenCalledExactlyOnceWith("sign_in_complete", {
        method: "password",
      });
    });

    it("counts the wrong codes down", async () => {
      const { result } = await toMfa({
        completeMfaSignIn: vi.fn().mockResolvedValue({ kind: "invalid-code" }),
      });

      await act(() => result.current.submitCode({ code: "000000" }));
      await act(() => result.current.submitCode({ code: "000001" }));

      expect(result.current.state).toMatchObject({
        step: "mfa",
        wrongCodes: 2,
        error: { kind: "invalid-code", attemptsLeft: 3 },
      });
    });

    it("gives the card back when the code came too late", async () => {
      const { result } = await toMfa({
        completeMfaSignIn: vi.fn().mockResolvedValue({ kind: "expired" }),
      });

      await act(() => result.current.submitCode({ code: "123456" }));

      expect(result.current.state).toMatchObject({
        step: "form",
        error: { kind: "mfa-expired" },
      });
      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "sign_in_failed",
        { method: "password", reason: "expired" },
      );
    });

    it("keeps a failed request under the field", async () => {
      const { result } = await toMfa();

      await act(() => result.current.submitCode({ code: "123456" }));

      expect(result.current.state).toMatchObject({
        step: "mfa",
        isSubmitting: false,
        error: { kind: "failed" },
      });
    });

    it("switches between the app's code and a recovery code", async () => {
      const { result } = await toMfa();

      act(() => result.current.switchMethod());

      expect(result.current.state).toMatchObject({ method: "recovery" });

      act(() => result.current.switchMethod());

      expect(result.current.state).toMatchObject({ method: "app" });
    });

    it("goes back to the card", async () => {
      const { result } = await toMfa();

      act(() => result.current.backToForm());

      expect(result.current.state).toMatchObject({
        step: "form",
        hasTried: false,
      });
    });
  });

  describe("given the client's code cannot be downloaded", () => {
    it("ends the sign-in as failed instead of waiting for ever", async () => {
      const { result } = renderSignIn({
        signInWithPassword: vi.fn().mockRejectedValue(new Error("offline")),
      });

      await act(() => result.current.signIn(CREDENTIALS));

      expect(result.current.state).toMatchObject({
        step: "form",
        isSubmitting: false,
        error: { kind: "failed" },
      });
    });

    it("ends a code as failed", async () => {
      const { result } = await toMfa({
        completeMfaSignIn: vi.fn().mockRejectedValue(new Error("offline")),
      });

      await act(() => result.current.submitCode({ code: "123456" }));

      expect(result.current.state).toMatchObject({
        step: "mfa",
        isSubmitting: false,
        error: { kind: "failed" },
      });
    });
  });

  describe("given the card went away during the sign-in", () => {
    it("signs nobody in when the answer comes", async () => {
      let answer: (value: unknown) => void = () => undefined;
      const { result, value, unmount } = renderSignIn({
        signInWithPassword: vi.fn(
          () =>
            new Promise((resolve) => {
              answer = resolve;
            }),
        ) as never,
      });

      let pending: Promise<void> = Promise.resolve();
      act(() => {
        pending = result.current.signIn(CREDENTIALS);
      });
      unmount();
      answer({ kind: "signed-in", account: createAuthAccount() });
      await pending;

      expect(value.setSignedIn).not.toHaveBeenCalled();
      expect(track).not.toHaveBeenCalled();
    });
  });
});
