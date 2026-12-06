import { AxiosError } from "axios";
import { describe, expect, it, vi } from "vitest";

import type { Registration } from "@/types/auth";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { registerAccount } from "./registerAccount";

const REGISTRATION: Registration = {
  name: " Jan ",
  email: " jan@example.com ",
  password: " a long password ",
  language: "pl",
  termsVersion: "2026-10-01",
  isAtLeast16: true,
};

const register = (
  reply: Parameters<typeof routeRequests>[0][string],
  registration: Registration = REGISTRATION,
) =>
  registerAccount(
    createAccountHttp(routeRequests({ "POST /v1/account": reply })),
    registration,
  );

const sentBody = (adapter: ReturnType<typeof vi.fn>): unknown =>
  JSON.parse(adapter.mock.calls[0][0].data as string);

describe("registerAccount()", () => {
  describe("given a registration without a captcha", () => {
    it("sends the trimmed name and address, the password as it is, and no token", async () => {
      const reply = vi.fn(createApiReply(202));

      await register(reply);

      expect(sentBody(reply)).toEqual({
        name: "Jan",
        email: "jan@example.com",
        password: " a long password ",
        language: "pl",
        termsVersion: "2026-10-01",
        isAtLeast16: true,
      });
    });
  });

  describe("given a registration with a captcha token", () => {
    it("sends the token", async () => {
      const reply = vi.fn(createApiReply(202));

      await register(reply, { ...REGISTRATION, captchaToken: "token-1" });

      expect(sentBody(reply)).toMatchObject({ captchaToken: "token-1" });
    });
  });

  describe("given an accepted registration", () => {
    it("is accepted", async () => {
      await expect(register(createApiReply(202))).resolves.toEqual({
        kind: "accepted",
      });
    });
  });

  describe("given a refusal", () => {
    it("names the fields a validation refused", async () => {
      await expect(
        register(
          createApiReply(400, { violations: { password: ["too short"] } }),
        ),
      ).resolves.toEqual({ kind: "invalid", fields: ["password"] });
    });

    it("reads outdated terms with the current version", async () => {
      await expect(
        register(
          createApiReply(422, {
            context: { currentTermsVersion: "2026-12-01" },
          }),
        ),
      ).resolves.toEqual({
        kind: "terms-outdated",
        currentTermsVersion: "2026-12-01",
      });
    });

    it.each([
      [
        "a failed captcha",
        createApiReply(403, { context: { reason: "captcha_failed" } }),
        "captcha-failed",
      ],
      ["a 403 with another reason", createApiReply(403, {}), "failed"],
      [
        "a captcha that cannot be checked",
        createApiReply(503),
        "captcha-unavailable",
      ],
      ["a server error", createApiReply(500), "failed"],
      ["no connection", createApiError(AxiosError.ERR_NETWORK), "failed"],
    ])("reads %s", async (_, reply, kind) => {
      await expect(register(reply)).resolves.toEqual({ kind });
    });

    it("reads too many requests", async () => {
      await expect(
        register(createApiReply(429, {}, { "retry-after": "3600" })),
      ).resolves.toEqual({ kind: "rate-limited", retryAfterSeconds: 3600 });
    });
  });
});
