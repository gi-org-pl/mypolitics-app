import { describe, expect, it, vi } from "vitest";

import { createFakeAuthClient } from "./createFakeAuthClient";

const SUBMISSION = { token: "t", password: "a-long-password" };

describe("createFakeAuthClient()", () => {
  describe("given nothing", () => {
    it("is signed out and changes nothing", async () => {
      const client = createFakeAuthClient();

      expect(await client.getSession()).toBeNull();
      expect(
        await client.signInWithPassword({ email: "a@b.pl", password: "p" }),
      ).toEqual({ kind: "failed" });
      expect(await client.completeMfaSignIn("c", { code: "1" })).toEqual({
        kind: "failed",
      });
      expect(client.getGoogleSignInUrl({ language: "pl" })).toBe(
        "https://api.mypolitics.test/api/v1/session/google",
      );
      expect(
        await client.register({
          name: "Ala",
          email: "a@b.pl",
          password: "p",
          language: "pl",
          termsVersion: "2026-10-01",
          isAtLeast16: true,
        }),
      ).toEqual({ kind: "failed" });
      expect(await client.resendVerification("a@b.pl")).toEqual({
        kind: "failed",
      });
      expect(await client.verifyEmail(SUBMISSION)).toEqual({ kind: "failed" });
      expect(await client.requestPasswordReset("a@b.pl")).toEqual({
        kind: "failed",
      });
      expect(await client.confirmPasswordReset(SUBMISSION)).toEqual({
        kind: "failed",
      });
      expect(await client.acceptTerms("2026-10-01")).toEqual({
        kind: "failed",
      });
      expect(await client.updateAccount({ name: "Ola" })).toEqual({
        kind: "failed",
      });
      expect(await client.signOutEverywhere()).toEqual({ kind: "failed" });
      expect(await client.signOut()).toBeUndefined();
    });
  });

  describe("given an override", () => {
    it("uses it in place of the default", async () => {
      const getSession = vi.fn().mockResolvedValue({ id: "a", name: "Ola" });

      const client = createFakeAuthClient({ getSession });

      expect(await client.getSession()).toMatchObject({ name: "Ola" });
      expect(getSession).toHaveBeenCalledOnce();
    });
  });
});
