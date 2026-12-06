import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { changeAccountStatus } from "./changeAccountStatus";

// A fictional account, as the API answers it after the suspension.
const account = {
  id: "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70",
  email: "jan.kowalski@example.com",
  name: "Jan Kowalski",
  roles: ["CREATOR"],
  status: "SUSPENDED",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-10-12",
};

describe("changeAccountStatus()", () => {
  describe("when an admin suspends an account", () => {
    it("puts the status and the reason with the cookie and reads the account", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, account));

      await expect(
        changeAccountStatus(
          answering(adapter),
          account.id,
          "SUSPENDED",
          "Spam w tytułach quizów.",
        ),
      ).resolves.toEqual({ kind: "changed", account });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("put");
      expect(config.url).toBe(`/v1/account/${account.id}/status`);
      expect(config.withCredentials).toBe(true);
      expect(JSON.parse(config.data)).toEqual({
        status: "SUSPENDED",
        reason: "Spam w tytułach quizów.",
      });
    });
  });

  describe("given an answer that is not an account", () => {
    it("fails", async () => {
      await expect(
        changeAccountStatus(
          answering(createApiReply(200, {})),
          account.id,
          "ACTIVE",
          "Wyjaśnione.",
        ),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given the last active admin", () => {
    it("is a conflict with the API's words", async () => {
      await expect(
        changeAccountStatus(
          answering(
            createApiReply(409, {
              message: "At least one admin account must remain.",
            }),
          ),
          account.id,
          "SUSPENDED",
          "Powód.",
        ),
      ).resolves.toEqual({
        kind: "conflict",
        message: "At least one admin account must remain.",
      });
    });
  });
});
