import { describe, expect, it } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { signOutSession } from "./signOutSession";

const signOut = (reply: Parameters<typeof routeRequests>[0][string]) =>
  signOutSession(
    createAccountHttp(routeRequests({ "DELETE /v1/session": reply })),
  );

describe("signOutSession()", () => {
  describe("given the API ends the session", () => {
    it("resolves", async () => {
      await expect(signOut(createApiReply(204))).resolves.toBeUndefined();
    });
  });

  describe("given the API cannot end it", () => {
    it("rejects", async () => {
      await expect(signOut(createApiReply(500))).rejects.toBeDefined();
    });
  });
});
