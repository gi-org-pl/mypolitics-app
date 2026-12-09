import { describe, expect, it } from "vitest";

import {
  ACCOUNT,
  ACCOUNT_RESPONSE,
} from "@/services/auth/utils/account/readAccount.fixtures";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readSignedInAccount } from "./readSignedInAccount";

describe("readSignedInAccount()", () => {
  describe("given the new session can be read", () => {
    it("is signed in to its account", async () => {
      await expect(
        readSignedInAccount(
          createAccountHttp(createApiReply(200, ACCOUNT_RESPONSE)),
        ),
      ).resolves.toEqual({ kind: "signed-in", account: ACCOUNT });
    });
  });

  describe("given the new session is not there", () => {
    it("fails", async () => {
      await expect(
        readSignedInAccount(createAccountHttp(createApiReply(401))),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given the session cannot be read", () => {
    it("fails", async () => {
      await expect(
        readSignedInAccount(createAccountHttp(createApiReply(500))),
      ).resolves.toEqual({ kind: "failed" });
    });
  });
});
