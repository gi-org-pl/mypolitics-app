import { AxiosError } from "axios";
import { describe, expect, it } from "vitest";

import { ACCOUNT_RESPONSE } from "@/services/auth/utils/account/readAccount.fixtures";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { checkAccount } from "./checkAccount";

describe("checkAccount()", () => {
  it.each([
    ["signed-in", "a session", createApiReply(200, ACCOUNT_RESPONSE)],
    ["signed-out", "no session", createApiReply(401)],
    ["unreachable", "no connection", createApiError(AxiosError.ERR_NETWORK)],
    ["unreachable", "a server error", createApiReply(500)],
  ])("is %s given %s", async (expected, _, adapter) => {
    expect(await checkAccount(createAccountHttp(adapter))).toBe(expected);
  });
});
