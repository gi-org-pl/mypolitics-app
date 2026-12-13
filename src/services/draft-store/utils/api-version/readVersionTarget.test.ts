import { describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";

import { readVersionTarget } from "./readVersionTarget";

const ADMIN = createAuthAccount({ roles: ["CREATOR", "REVIEWER", "ADMIN"] });

const review = (status: string, ownerAccountId: string | null) =>
  createApiReply(200, {
    id: "live",
    title: "Quiz",
    type: "OFFICIAL",
    status,
    isPublic: true,
    tags: [],
    ownerAccountId,
    previousVersionId: null,
    reviewNote: null,
    createdAt: "2026-12-13T08:00:00.000Z",
  });

const read = (
  reply: ReturnType<typeof createApiReply>,
  account: ReturnType<typeof createAuthAccount> = ADMIN,
) =>
  readVersionTarget(
    createAccountHttp(routeRequests({ "GET /v1/survey/live/review": reply })),
    account,
    "live",
  );

describe("readVersionTarget()", () => {
  describe("given an admin session and a published quiz", () => {
    it("is a target that needs an owner when the quiz has none", async () => {
      await expect(read(review("PUBLISHED", null))).resolves.toEqual({
        surveyId: "live",
        needsOwner: true,
        publishes: true,
      });
    });

    it("needs no owner when the admin owns it, and does not publish without the reviewer role", async () => {
      await expect(
        read(
          review("PUBLISHED", ADMIN.id),
          createAuthAccount({ roles: ["ADMIN"] }),
        ),
      ).resolves.toEqual({
        surveyId: "live",
        needsOwner: false,
        publishes: false,
      });
    });
  });

  describe.each([
    ["a quiz of another account", review("PUBLISHED", "someone-else")],
    ["a quiz that is not published", review("READY_FOR_REVIEW", null)],
    ["a quiz the API does not have", createApiReply(404)],
    ["an API that cannot be reached", createApiError("ERR_NETWORK")],
  ])("given %s", (_, reply) => {
    it("is no target", async () => {
      await expect(read(reply)).resolves.toBeUndefined();
    });
  });

  describe.each([
    ["a creator", createAuthAccount()],
    [
      "an admin in a password session",
      createAuthAccount({ roles: ["ADMIN"], signedInWith: "password" }),
    ],
  ])("given %s", (_, account) => {
    it("is no target, without asking", async () => {
      await expect(
        read(createApiError("ERR_NETWORK"), account),
      ).resolves.toBeUndefined();
    });
  });
});
