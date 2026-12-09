import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { getAdminAccount } from "./getAdminAccount";

// A fictional account.
const account = {
  id: "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: true,
  createdAt: "2026-03-04",
};

describe("getAdminAccount()", () => {
  describe("given an account", () => {
    it("asks for it with the cookie and reads it", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, account));

      await expect(
        getAdminAccount(answering(adapter), account.id),
      ).resolves.toEqual({ kind: "read", account });

      const [config] = adapter.mock.calls[0];

      expect(config.method).toBe("get");
      expect(config.url).toBe(`/v1/account/${account.id}`);
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given an answer that is not an account", () => {
    it("fails", async () => {
      await expect(
        getAdminAccount(answering(createApiReply(200, { id: 1 })), account.id),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given no such account", () => {
    it("is not found", async () => {
      await expect(
        getAdminAccount(
          answering(
            createApiReply(404, {
              message: "Account with given ID not found.",
            }),
          ),
          account.id,
        ),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });
});
