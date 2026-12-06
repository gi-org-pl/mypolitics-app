import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { listAdminAccounts } from "./listAdminAccounts";

// A fictional account.
const account = {
  id: "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70",
  email: "jan.kowalski@example.com",
  name: "Jan Kowalski",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: false,
  createdAt: "2026-10-12",
};

describe("listAdminAccounts()", () => {
  describe("given a search and a filter", () => {
    it("sends only the parts given, with the cookie, and reads the page", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, {
          data: [account],
          meta: { page: 1, pageSize: 8, totalCount: 1, totalPages: 1 },
        }),
      );

      await expect(
        listAdminAccounts(answering(adapter), {
          search: "kowal",
          pageSize: 8,
          status: undefined,
          role: "CREATOR",
        }),
      ).resolves.toEqual({
        kind: "listed",
        page: {
          accounts: [account],
          page: 1,
          pageSize: 8,
          totalCount: 1,
          totalPages: 1,
        },
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe("/v1/account");
      expect(config.params).toEqual({
        search: "kowal",
        pageSize: 8,
        role: "CREATOR",
      });
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given an empty search and an answer that is not a page", () => {
    it("does not send the search, and fails", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, {}));

      await expect(
        listAdminAccounts(answering(adapter), { search: "" }),
      ).resolves.toEqual({ kind: "failed" });
      expect(adapter.mock.calls[0][0].params).toEqual({});
    });
  });

  describe("given a refusal", () => {
    it("is the failure it means", async () => {
      await expect(
        listAdminAccounts(answering(createApiReply(403, {})), {}),
      ).resolves.toEqual({ kind: "forbidden" });
    });
  });
});
