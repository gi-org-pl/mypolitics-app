import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { listAccountSignIns } from "./listAccountSignIns";

const ACCOUNT_ID = "8d0c5a1e-4b7f-4f43-9d0e-2a6c1b3e5f70";
const META = { page: 2, pageSize: 10, totalCount: 11, totalPages: 2 };
const ITEM = { method: "google", signedInAt: "2026-12-01T09:30:00.000Z" };
const EXPECTED = { method: "google", signedInAt: "2026-12-01T09:30:00.000Z" };
const PAGE = { page: 2, pageSize: 10 };

describe("listAccountSignIns()", () => {
  describe("given a page", () => {
    it("asks for the page with the cookie and reads it", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, { data: [ITEM], meta: META }),
      );

      await expect(
        listAccountSignIns(answering(adapter), ACCOUNT_ID, PAGE),
      ).resolves.toMatchObject({
        kind: "listed",
        page: { items: [EXPECTED], page: 2, totalPages: 2 },
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe(`/v1/account/${ACCOUNT_ID}/sign-ins`);
      expect(config.params).toEqual(PAGE);
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given an answer that is not a page", () => {
    it("fails", async () => {
      await expect(
        listAccountSignIns(
          answering(createApiReply(200, [])),
          ACCOUNT_ID,
          PAGE,
        ),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given a refusal of the session", () => {
    it("is the failure it means", async () => {
      await expect(
        listAccountSignIns(
          answering(createApiReply(401, {})),
          ACCOUNT_ID,
          PAGE,
        ),
      ).resolves.toEqual({ kind: "signed-out" });
    });
  });

  describe("given an account that is not there", () => {
    it("is not found", async () => {
      await expect(
        listAccountSignIns(
          answering(createApiReply(404, {})),
          ACCOUNT_ID,
          PAGE,
        ),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });
});
