import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { resetAccountMfa } from "./resetAccountMfa";

const ACCOUNT_ID = "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70";

describe("resetAccountMfa()", () => {
  describe("when an admin turns two-step sign-in off", () => {
    it("deletes it with the reason in the body and the cookie", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(204));

      await expect(
        resetAccountMfa(answering(adapter), ACCOUNT_ID, "Zgubiony telefon."),
      ).resolves.toEqual({ kind: "reset" });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("delete");
      expect(config.url).toBe(`/v1/account/${ACCOUNT_ID}/mfa`);
      expect(config.withCredentials).toBe(true);
      expect(JSON.parse(config.data)).toEqual({ reason: "Zgubiony telefon." });
    });
  });

  describe("given an account without two-step sign-in", () => {
    it("is a conflict with the API's words", async () => {
      await expect(
        resetAccountMfa(
          answering(
            createApiReply(409, {
              message: "Two-factor authentication is not enabled.",
            }),
          ),
          ACCOUNT_ID,
          "Powód.",
        ),
      ).resolves.toEqual({
        kind: "conflict",
        message: "Two-factor authentication is not enabled.",
      });
    });
  });
});
