import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { signOutEverywhere } from "./signOutEverywhere";

const signOut = (reply: Parameters<typeof routeRequests>[0][string]) =>
  signOutEverywhere(
    createAccountHttp(
      routeRequests({ "DELETE /v1/account/me/sessions": reply }),
    ),
  );

describe("signOutEverywhere()", () => {
  describe("given a session", () => {
    it("asks the API to end every session", async () => {
      const reply = vi.fn(createApiReply(204));

      await signOut(reply);

      expect(reply).toHaveBeenCalledTimes(1);
    });

    it("is done", async () => {
      await expect(signOut(createApiReply(204))).resolves.toEqual({
        kind: "done",
      });
    });
  });

  describe("given a refusal", () => {
    it("reads a session that had already ended", async () => {
      await expect(signOut(createApiReply(401))).resolves.toEqual({
        kind: "signed-out",
      });
    });

    it("reads too many requests", async () => {
      await expect(signOut(createApiReply(429))).resolves.toEqual({
        kind: "rate-limited",
      });
    });

    it("fails on a server error", async () => {
      await expect(signOut(createApiReply(500))).resolves.toEqual({
        kind: "failed",
      });
    });
  });
});
