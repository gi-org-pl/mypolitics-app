import type { AxiosAdapter, InternalAxiosRequestConfig } from "axios";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_API_URL } from "@/constants/api";
import { apiClient } from "@/services/api/client/apiClient";
import {
  ACCOUNT,
  ACCOUNT_RESPONSE,
} from "@/services/auth/utils/account/readAccount.fixtures";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import {
  createAccountHttp,
  TEST_API_URL,
} from "@/utils/vitest/auth/createAccountHttp";

import { createApiAuthClient } from "./createApiAuthClient";

// The API answers every account request; the adapter keeps what was sent.
const createRecordingClient = () => {
  const requests: InternalAxiosRequestConfig[] = [];
  const answer = routeRequests({
    "GET /v1/account/me": createApiReply(200, ACCOUNT_RESPONSE),
    "POST /v1/session": createApiReply(204),
    "POST /v1/session/mfa": createApiReply(204),
    "DELETE /v1/session": createApiReply(204),
    "POST /v1/account": createApiReply(202),
    "POST /v1/account/verification": createApiReply(204),
    "POST /v1/account/verification/resend": createApiReply(202),
    "POST /v1/password-reset": createApiReply(202),
    "POST /v1/password-reset/confirm": createApiReply(204),
    "PUT /v1/account/me/terms": createApiReply(200),
    "PATCH /v1/account/me": createApiReply(200, ACCOUNT_RESPONSE),
    "DELETE /v1/account/me/sessions": createApiReply(204),
  });
  const adapter: AxiosAdapter = (config) => {
    requests.push(config);

    return answer(config);
  };

  return {
    client: createApiAuthClient({
      baseUrl: TEST_API_URL,
      http: createAccountHttp(adapter),
    }),
    requests,
  };
};

const SUBMISSION = { token: "dG9rZW4", password: "a-long-password" };

describe("createApiAuthClient()", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given the API answers every call", () => {
    it("reaches each endpoint with credentials and reads each answer", async () => {
      const { client, requests } = createRecordingClient();

      await expect(client.getSession()).resolves.toEqual(ACCOUNT);
      await expect(
        client.signInWithPassword({ email: "jan@example.com", password: "p" }),
      ).resolves.toEqual({ kind: "signed-in", account: ACCOUNT });
      await expect(
        client.completeMfaSignIn("c1", { code: "123456" }),
      ).resolves.toEqual({ kind: "signed-in", account: ACCOUNT });
      await expect(
        client.register({
          name: "Jan",
          email: "jan@example.com",
          password: "a-long-password",
          language: "pl",
          termsVersion: "2026-10-01",
          isAtLeast16: true,
        }),
      ).resolves.toEqual({ kind: "accepted" });
      await expect(
        client.resendVerification("jan@example.com"),
      ).resolves.toEqual({ kind: "accepted" });
      await expect(client.verifyEmail(SUBMISSION)).resolves.toEqual({
        kind: "done",
      });
      await expect(
        client.requestPasswordReset("jan@example.com"),
      ).resolves.toEqual({ kind: "accepted" });
      await expect(client.confirmPasswordReset(SUBMISSION)).resolves.toEqual({
        kind: "done",
      });
      await expect(client.acceptTerms("2026-10-01")).resolves.toEqual({
        kind: "done",
      });
      await expect(client.updateAccount({ language: "en" })).resolves.toEqual({
        kind: "done",
        account: ACCOUNT,
      });
      await expect(client.signOutEverywhere()).resolves.toEqual({
        kind: "done",
      });
      await expect(client.signOut()).resolves.toBeUndefined();

      expect(
        requests.map((request) => `${request.method} ${request.url}`),
      ).toEqual([
        "get /v1/account/me",
        "post /v1/session",
        "get /v1/account/me",
        "post /v1/session/mfa",
        "get /v1/account/me",
        "post /v1/account",
        "post /v1/account/verification/resend",
        "post /v1/account/verification",
        "post /v1/password-reset",
        "post /v1/password-reset/confirm",
        "put /v1/account/me/terms",
        "patch /v1/account/me",
        "delete /v1/account/me/sessions",
        "delete /v1/session",
      ]);
      expect(requests.every((request) => request.withCredentials)).toBe(true);
    });
  });

  describe("given a Google sign-in", () => {
    it("is an address of the API, never a request", () => {
      const { client, requests } = createRecordingClient();

      expect(client.getGoogleSignInUrl({ language: "pl" })).toBe(
        `${TEST_API_URL}/v1/session/google?language=pl`,
      );
      expect(requests).toEqual([]);
    });
  });

  describe("given no options", () => {
    it("uses the API of the build", () => {
      expect(createApiAuthClient().getGoogleSignInUrl({ language: "en" })).toBe(
        `${DEFAULT_API_URL}/v1/session/google?language=en`,
      );
    });

    it("uses the address the build names", () => {
      vi.stubEnv("VITE_API_URL", "https://api.example.test/api");

      expect(createApiAuthClient().getGoogleSignInUrl({ language: "pl" })).toBe(
        "https://api.example.test/api/v1/session/google?language=pl",
      );
    });
  });

  describe("given the survey and result requests", () => {
    it("leaves them without credentials", () => {
      createApiAuthClient();

      expect(apiClient.defaults.withCredentials).toBeFalsy();
    });
  });
});
