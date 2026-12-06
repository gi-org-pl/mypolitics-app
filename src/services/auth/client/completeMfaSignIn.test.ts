import { AxiosError } from "axios";
import { describe, expect, it, vi } from "vitest";

import {
  ACCOUNT,
  ACCOUNT_RESPONSE,
} from "@/services/auth/utils/account/readAccount.fixtures";
import type { MfaCode } from "@/types/auth";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { completeMfaSignIn } from "./completeMfaSignIn";

const complete = (
  session: Parameters<typeof routeRequests>[0][string],
  code: MfaCode = { code: "123456" },
) =>
  completeMfaSignIn(
    createAccountHttp(
      routeRequests({
        "POST /v1/session/mfa": session,
        "GET /v1/account/me": createApiReply(200, ACCOUNT_RESPONSE),
      }),
    ),
    "c1",
    code,
  );

describe("completeMfaSignIn()", () => {
  describe("given the right code", () => {
    it.each<[string, MfaCode, Record<string, string>]>([
      ["a code of the app", { code: " 123456 " }, { code: "123456" }],
      [
        "a recovery code",
        { recoveryCode: " abcde-fghij " },
        { recoveryCode: "abcde-fghij" },
      ],
    ])("sends the challenge with %s", async (_, code, sent) => {
      const session = vi.fn(createApiReply(204));

      await complete(session, code);

      expect(JSON.parse(session.mock.calls[0][0].data as string)).toEqual({
        challenge: "c1",
        ...sent,
      });
    });

    it("is signed in", async () => {
      await expect(complete(createApiReply(204))).resolves.toEqual({
        kind: "signed-in",
        account: ACCOUNT,
      });
    });
  });

  describe("given a refusal", () => {
    it.each([
      [
        "a wrong code",
        createApiReply(401, { message: "Code is invalid." }),
        "invalid-code",
      ],
      ["a 401 without a message", createApiReply(401), "invalid-code"],
      ["a code of the wrong shape", createApiReply(400, {}), "invalid-code"],
      [
        "a challenge that is gone",
        createApiReply(401, { message: "Sign-in has expired. Sign in again." }),
        "expired",
      ],
      ["a server error", createApiReply(500), "failed"],
      ["no connection", createApiError(AxiosError.ERR_NETWORK), "failed"],
    ])("reads %s", async (_, session, kind) => {
      await expect(complete(session)).resolves.toEqual({ kind });
    });

    it("reads too many requests", async () => {
      await expect(complete(createApiReply(429))).resolves.toEqual({
        kind: "rate-limited",
      });
    });
  });
});
