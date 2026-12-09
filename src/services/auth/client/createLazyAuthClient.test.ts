import { describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";

import { createLazyAuthClient } from "./createLazyAuthClient";

const SUBMISSION = { token: "t", password: "a-long-password" };
const REGISTRATION = {
  name: "Ala",
  email: "a@b.pl",
  password: "a-long-password",
  language: "pl",
  termsVersion: "2026-10-01",
  isAtLeast16: true,
} as const;

const createLoaded = () => {
  const real = createFakeAuthClient({
    getSession: vi.fn().mockResolvedValue(createAuthAccount()),
  });
  const load = vi.fn(async (): Promise<AccountClient> => real);

  return { real, load };
};

describe("createLazyAuthClient()", () => {
  describe("given it is made", () => {
    it("loads nothing yet", () => {
      const { load } = createLoaded();

      createLazyAuthClient(load, "https://api.mypolitics.test/api");

      expect(load).not.toHaveBeenCalled();
    });
  });

  describe("given the Google address is asked for", () => {
    it("builds it at once, without loading the client", () => {
      const { load } = createLoaded();
      const client = createLazyAuthClient(
        load,
        "https://api.mypolitics.test/api",
      );

      expect(client.getGoogleSignInUrl({ language: "en" })).toBe(
        "https://api.mypolitics.test/api/v1/session/google?language=en",
      );
      expect(load).not.toHaveBeenCalled();
    });
  });

  describe("given requests", () => {
    it("loads the client once and hands every call to it", async () => {
      const { real, load } = createLoaded();
      const client = createLazyAuthClient(load, "https://api.test");

      await expect(client.getSession()).resolves.toEqual(createAuthAccount());
      await client.signInWithPassword({ email: "a@b.pl", password: "p" });
      await client.completeMfaSignIn("c1", { code: "123456" });
      await client.register(REGISTRATION);
      await client.resendVerification("a@b.pl");
      await client.verifyEmail(SUBMISSION);
      await client.requestPasswordReset("a@b.pl");
      await client.confirmPasswordReset(SUBMISSION);
      await client.acceptTerms("2026-10-01");
      await client.updateAccount({ name: "Ola" });
      await client.signOutEverywhere();
      await client.signOut();

      expect(load).toHaveBeenCalledOnce();
      expect(real.signInWithPassword).toHaveBeenCalledWith({
        email: "a@b.pl",
        password: "p",
      });
      expect(real.completeMfaSignIn).toHaveBeenCalledWith("c1", {
        code: "123456",
      });
      expect(real.register).toHaveBeenCalledWith(REGISTRATION);
      expect(real.resendVerification).toHaveBeenCalledWith("a@b.pl");
      expect(real.verifyEmail).toHaveBeenCalledWith(SUBMISSION);
      expect(real.requestPasswordReset).toHaveBeenCalledWith("a@b.pl");
      expect(real.confirmPasswordReset).toHaveBeenCalledWith(SUBMISSION);
      expect(real.acceptTerms).toHaveBeenCalledWith("2026-10-01");
      expect(real.updateAccount).toHaveBeenCalledWith({ name: "Ola" });
      expect(real.signOutEverywhere).toHaveBeenCalledOnce();
      expect(real.signOut).toHaveBeenCalledOnce();
    });
  });

  describe("given the client cannot be loaded", () => {
    it("rejects the read of the session", async () => {
      const client = createLazyAuthClient(
        () => Promise.reject(new Error("offline")),
        "https://api.test",
      );

      await expect(client.getSession()).rejects.toThrow("offline");
    });

    it("downloads it again on the next request", async () => {
      const { real } = createLoaded();
      const load = vi
        .fn<() => Promise<AccountClient>>()
        .mockRejectedValueOnce(new Error("offline"))
        .mockResolvedValueOnce(real);
      const client = createLazyAuthClient(load, "https://api.test");

      await expect(client.getSession()).rejects.toThrow("offline");
      await expect(client.getSession()).resolves.toEqual(createAuthAccount());
      expect(load).toHaveBeenCalledTimes(2);
    });
  });

  describe("given no base address", () => {
    it("uses the API of the build", () => {
      const { load } = createLoaded();

      expect(
        createLazyAuthClient(load).getGoogleSignInUrl({ language: "pl" }),
      ).toMatch(/\/v1\/session\/google\?language=pl$/);
    });
  });
});
