import { describe, expect, it } from "vitest";

import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";

import { createOfflineAuthClient } from "./createOfflineAuthClient";

const SUBMISSION = { token: "t", password: "a-long-password" };

describe("createOfflineAuthClient()", () => {
  describe("given no account", () => {
    it("is signed out and every request fails", async () => {
      const client = createOfflineAuthClient();

      expect(await client.getSession()).toBeNull();
      expect(
        await client.signInWithPassword({ email: "a@b.pl", password: "p" }),
      ).toEqual({ kind: "failed" });
      expect(await client.completeMfaSignIn("c", { code: "1" })).toEqual({
        kind: "failed",
      });
      expect(client.getGoogleSignInUrl({ language: "pl" })).toBe("#google");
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
    });
  });

  describe("given an account", () => {
    it("holds its session until it signs out", async () => {
      const account = createAuthAccount();
      const client = createOfflineAuthClient(account);

      expect(await client.getSession()).toBe(account);

      await client.signOut();

      expect(await client.getSession()).toBeNull();
    });
  });
});
