import { describe, expect, it, vi } from "vitest";

import {
  ACCOUNT,
  ACCOUNT_RESPONSE,
} from "@/services/auth/utils/account/readAccount.fixtures";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { updateAccount } from "./updateAccount";

const update = (reply: Parameters<typeof routeRequests>[0][string]) =>
  updateAccount(
    createAccountHttp(routeRequests({ "PATCH /v1/account/me": reply })),
    { name: "Ola" },
  );

describe("updateAccount()", () => {
  describe("given changes the API accepts", () => {
    it("sends only the changes", async () => {
      const reply = vi.fn(createApiReply(200, ACCOUNT_RESPONSE));

      await update(reply);

      expect(JSON.parse(reply.mock.calls[0][0].data as string)).toEqual({
        name: "Ola",
      });
    });

    it("is done, with the account as the API now has it", async () => {
      await expect(
        update(createApiReply(200, ACCOUNT_RESPONSE)),
      ).resolves.toEqual({ kind: "done", account: ACCOUNT });
    });
  });

  describe("given an answer that cannot be read", () => {
    it("fails", async () => {
      await expect(update(createApiReply(200, { id: "" }))).resolves.toEqual({
        kind: "failed",
      });
    });
  });

  describe("given a refusal", () => {
    it("names the fields the API refused", async () => {
      await expect(
        update(
          createApiReply(400, {
            message: "Validation failed",
            violations: { name: ["too long"] },
          }),
        ),
      ).resolves.toEqual({ kind: "invalid", fields: ["name"] });
    });

    it("reads a session that ended", async () => {
      await expect(update(createApiReply(401))).resolves.toEqual({
        kind: "signed-out",
      });
    });

    it("reads too many requests, with the wait", async () => {
      await expect(
        update(createApiReply(429, {}, { "retry-after": "120" })),
      ).resolves.toEqual({ kind: "rate-limited", retryAfterSeconds: 120 });
    });

    it("fails on a server error", async () => {
      await expect(update(createApiReply(500))).resolves.toEqual({
        kind: "failed",
      });
    });
  });
});
