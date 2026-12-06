import { AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import {
  ACCOUNT,
  ACCOUNT_RESPONSE,
} from "@/services/auth/utils/account/readAccount.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { getCurrentAccount } from "./getCurrentAccount";

describe("getCurrentAccount()", () => {
  describe("given a session", () => {
    it("is its account, read from /v1/account/me", async () => {
      const http = answering(createApiReply(200, ACCOUNT_RESPONSE));

      await expect(getCurrentAccount(http)).resolves.toEqual(ACCOUNT);
    });
  });

  describe("given no session", () => {
    it.each([401, 404])("is null when the API answers %i", async (status) => {
      await expect(
        getCurrentAccount(answering(createApiReply(status))),
      ).resolves.toBeNull();
    });
  });

  describe("given an API that fails or cannot be reached", () => {
    it.each([
      ["a server error", createApiReply(500)],
      ["no connection", createApiError(AxiosError.ERR_NETWORK)],
      ["a timeout", createApiError(AxiosError.ETIMEDOUT)],
    ])("rejects on %s", async (_, adapter) => {
      await expect(getCurrentAccount(answering(adapter))).rejects.toThrow(
        "The session could not be read",
      );
    });
  });

  describe("given an answer that cannot be read", () => {
    it("rejects", async () => {
      await expect(
        getCurrentAccount(answering(createApiReply(200, { id: "a" }))),
      ).rejects.toThrow("The account could not be read");
    });
  });
});
