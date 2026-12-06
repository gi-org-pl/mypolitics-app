import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { listAccountAudit } from "./listAccountAudit";

const ACCOUNT_ID = "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70";

// A fictional entry: the two-step sign-in of the account was turned off.
const entry = {
  id: "e1",
  actorAccountId: "5a0c2d1e-7b3f-4e6a-9c1d-2f4b6a8c0e12",
  targetAccountId: ACCOUNT_ID,
  action: "MFA_RESET",
  reason: "Zgubiony telefon.",
  details: {},
  createdAt: "2026-12-05T13:03:00.000Z",
};

describe("listAccountAudit()", () => {
  describe("given a page of the history", () => {
    it("asks for the page with the cookie and reads it", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, {
          data: [entry],
          meta: { page: 2, pageSize: 20, totalCount: 21, totalPages: 2 },
        }),
      );

      await expect(
        listAccountAudit(answering(adapter), ACCOUNT_ID, {
          page: 2,
          pageSize: 20,
        }),
      ).resolves.toMatchObject({
        kind: "listed",
        page: {
          entries: [{ id: "e1", action: "MFA_RESET" }],
          page: 2,
          totalPages: 2,
        },
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe(`/v1/account/${ACCOUNT_ID}/audit`);
      expect(config.params).toEqual({ page: 2, pageSize: 20 });
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given an answer that is not a page", () => {
    it("fails", async () => {
      await expect(
        listAccountAudit(answering(createApiReply(200, [])), ACCOUNT_ID, {
          page: 1,
          pageSize: 20,
        }),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given a refusal of the session", () => {
    it("is the failure it means", async () => {
      await expect(
        listAccountAudit(answering(createApiReply(401, {})), ACCOUNT_ID, {
          page: 1,
          pageSize: 20,
        }),
      ).resolves.toEqual({ kind: "signed-out" });
    });
  });
});
