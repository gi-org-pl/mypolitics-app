import { AxiosError } from "axios";
import { describe, expect, it, vi } from "vitest";

import {
  ACCOUNT,
  ACCOUNT_RESPONSE,
} from "@/services/auth/utils/account/readAccount.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { signInWithPassword } from "./signInWithPassword";

const CREDENTIALS = { email: " jan@example.com ", password: "a-long-password" };

const signIn = (
  session: Parameters<typeof routeRequests>[0][string],
  me = createApiReply(200, ACCOUNT_RESPONSE),
) =>
  signInWithPassword(
    createAccountHttp(
      routeRequests({ "POST /v1/session": session, "GET /v1/account/me": me }),
    ),
    CREDENTIALS,
  );

describe("signInWithPassword()", () => {
  describe("given the right password", () => {
    it("sends the trimmed address and the password as they are", async () => {
      const session = vi.fn(createApiReply(204));

      await signIn(session);

      expect(JSON.parse(session.mock.calls[0][0].data as string)).toEqual({
        email: "jan@example.com",
        password: "a-long-password",
      });
    });

    it("is signed in to the account of the new session", async () => {
      await expect(signIn(createApiReply(204))).resolves.toEqual({
        kind: "signed-in",
        account: ACCOUNT,
      });
    });

    it("fails when the new session cannot be read", async () => {
      await expect(
        signIn(createApiReply(204), createApiReply(500)),
      ).resolves.toEqual({ kind: "failed" });
      await expect(
        signIn(createApiReply(204), createApiReply(401)),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given an account with two-factor sign-in", () => {
    it("asks for a code with the challenge", async () => {
      await expect(
        signIn(createApiReply(202, { mfaRequired: true, challenge: "c1" })),
      ).resolves.toEqual({ kind: "mfa-required", challenge: "c1" });
    });

    it("fails when the challenge cannot be read", async () => {
      await expect(signIn(createApiReply(202, {}))).resolves.toEqual({
        kind: "failed",
      });
    });
  });

  describe("given a refusal", () => {
    it.each([
      [
        "a wrong address or password",
        createApiReply(401),
        "invalid-credentials",
      ],
      [
        "an address that is not confirmed",
        createApiReply(403, { context: { reason: "email_not_verified" } }),
        "email-not-verified",
      ],
      [
        "a suspended account",
        createApiReply(403, { context: { reason: "account_suspended" } }),
        "suspended",
      ],
      [
        "an address the API does not take",
        createApiReply(400, { violations: { email: ["invalid"] } }),
        "invalid-email",
      ],
      ["a 403 with another reason", createApiReply(403, {}), "failed"],
      ["a server error", createApiReply(500), "failed"],
      ["no connection", createApiError(AxiosError.ERR_NETWORK), "failed"],
    ])("reads %s", async (_, session, kind) => {
      await expect(signIn(session)).resolves.toEqual({ kind });
    });

    it("reads too many requests with the wait", async () => {
      await expect(
        signIn(createApiReply(429, {}, { "retry-after": "900" })),
      ).resolves.toEqual({ kind: "rate-limited", retryAfterSeconds: 900 });
    });
  });
});
