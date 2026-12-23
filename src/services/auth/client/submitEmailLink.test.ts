import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { submitEmailLink } from "./submitEmailLink";

const ENDPOINT = "/v1/account/verification";
const SUBMISSION = { token: "dG9rZW4", password: "a-long-password" };

const submit = (reply: Parameters<typeof routeRequests>[0][string]) =>
  submitEmailLink(
    createAccountHttp(routeRequests({ [`POST ${ENDPOINT}`]: reply })),
    ENDPOINT,
    SUBMISSION,
  );

describe("submitEmailLink()", () => {
  describe("given a valid token", () => {
    it("sends the token and the password", async () => {
      const reply = vi.fn(createApiReply(204));

      await submit(reply);

      expect(JSON.parse(reply.mock.calls[0][0].data as string)).toEqual(
        SUBMISSION,
      );
    });

    it("is done", async () => {
      await expect(submit(createApiReply(204))).resolves.toEqual({
        kind: "done",
      });
    });
  });

  describe("given a refusal", () => {
    it("reads a wrong, used or expired token", async () => {
      await expect(
        submit(
          createApiReply(400, { message: "Token is invalid or has expired." }),
        ),
      ).resolves.toEqual({ kind: "invalid-token" });
    });

    it("does not blame the token for a refused password", async () => {
      await expect(
        submit(
          createApiReply(400, { violations: { password: ["too short"] } }),
        ),
      ).resolves.toEqual({ kind: "failed" });
    });

    it("reads too many requests", async () => {
      await expect(submit(createApiReply(429))).resolves.toEqual({
        kind: "rate-limited",
      });
    });

    it("fails on a server error", async () => {
      await expect(submit(createApiReply(500))).resolves.toEqual({
        kind: "failed",
      });
    });
  });
});
