import { AxiosError } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { requestEmail } from "./requestEmail";

const ENDPOINT = "/v1/password-reset";

const request = (reply: Parameters<typeof routeRequests>[0][string]) =>
  requestEmail(
    createAccountHttp(routeRequests({ [`POST ${ENDPOINT}`]: reply })),
    ENDPOINT,
    " jan@example.com ",
  );

describe("requestEmail()", () => {
  describe("given an address", () => {
    it("sends it trimmed to the endpoint", async () => {
      const reply = vi.fn(createApiReply(202));

      await request(reply);

      expect(JSON.parse(reply.mock.calls[0][0].data as string)).toEqual({
        email: "jan@example.com",
      });
    });

    it("is accepted", async () => {
      await expect(request(createApiReply(202))).resolves.toEqual({
        kind: "accepted",
      });
    });
  });

  describe("given a refusal", () => {
    it("reads an address the API does not take", async () => {
      await expect(
        request(createApiReply(400, { violations: { email: ["invalid"] } })),
      ).resolves.toEqual({ kind: "invalid-email" });
    });

    it("reads too many requests", async () => {
      await expect(
        request(createApiReply(429, {}, { "retry-after": "60" })),
      ).resolves.toEqual({ kind: "rate-limited", retryAfterSeconds: 60 });
    });

    it.each([
      ["a server error", createApiReply(500)],
      ["no connection", createApiError(AxiosError.ERR_NETWORK)],
    ])("fails on %s", async (_, reply) => {
      await expect(request(reply)).resolves.toEqual({ kind: "failed" });
    });
  });
});
