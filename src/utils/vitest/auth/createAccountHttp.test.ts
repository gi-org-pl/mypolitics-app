import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { createAccountHttp, TEST_API_URL } from "./createAccountHttp";

describe("createAccountHttp()", () => {
  describe("given an adapter", () => {
    it("answers every request with it, on the client's settings", async () => {
      const adapter = vi.fn(createApiReply(200, { ok: true }));
      const http = createAccountHttp(adapter);

      await expect(http.get("/v1/account/me")).resolves.toMatchObject({
        data: { ok: true },
      });
      expect(adapter).toHaveBeenCalledWith(
        expect.objectContaining({
          baseURL: TEST_API_URL,
          withCredentials: true,
        }),
      );
    });
  });
});
