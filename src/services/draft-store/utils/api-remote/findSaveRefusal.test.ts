import { describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { findSaveRefusal } from "./findSaveRefusal";

const ownedBy = (ownerAccountId: string | null) =>
  createApiReply(200, {
    id: "s1",
    title: "Quiz",
    createdAt: "2026-12-06T08:00:00.000Z",
    isPublic: false,
    status: "DRAFT",
    reviewNote: null,
    type: "COMMUNITY",
    tags: [],
    ownerAccountId,
    previousVersionId: null,
  });

describe("findSaveRefusal()", () => {
  it.each([
    ["the admin's own quiz", ownedBy("account-1"), undefined],
    ["another account's quiz", ownedBy("account-2"), "forbidden"],
    ["a quiz with no owner", ownedBy(null), "forbidden"],
    ["a quiz that is gone", createApiReply(404), undefined],
    ["a session that ended", createApiReply(401), "signed-out"],
    ["a session without the role", createApiReply(403), "forbidden"],
    ["no answer", createApiError("ERR_NETWORK"), "unreachable"],
    ["a broken API", createApiReply(500), "unreachable"],
  ])("reads %s", async (_, reply, expected) => {
    const http = createAccountHttp(
      routeRequests({ "GET /v1/survey/s1/review": reply }),
    );

    await expect(findSaveRefusal(http, "s1", "account-1")).resolves.toBe(
      expected,
    );
  });
});
