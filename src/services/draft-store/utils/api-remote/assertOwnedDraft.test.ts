import { describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { assertOwnedDraft } from "./assertOwnedDraft";
import { OwnershipError } from "./OwnershipError";

const quiz = (
  id: string,
  status: "DRAFT" | "READY_FOR_REVIEW" | "PUBLISHED",
) => ({
  id,
  title: "Quiz",
  createdAt: "2026-12-06T08:00:00.000Z",
  isPublic: false,
  status,
  reviewNote: null,
});

const check = (reply: ReturnType<typeof createApiReply>) =>
  assertOwnedDraft(
    createAccountHttp(routeRequests({ "GET /v1/account/me/surveys": reply })),
    "s1",
    "pl",
  );

describe("assertOwnedDraft()", () => {
  describe("given a survey that is the person's draft", () => {
    it("resolves", async () => {
      await expect(
        check(
          createApiReply(200, [
            quiz("other", "PUBLISHED"),
            quiz("s1", "DRAFT"),
          ]),
        ),
      ).resolves.toBeUndefined();
    });
  });

  describe("given a survey the account does not list", () => {
    it("rejects with an ownership error", async () => {
      await expect(
        check(createApiReply(200, [quiz("other", "DRAFT")])),
      ).rejects.toBeInstanceOf(OwnershipError);
    });
  });

  describe("given a survey that is not a draft", () => {
    it.each(["PUBLISHED", "READY_FOR_REVIEW"] as const)(
      "rejects when it is %s",
      async (status) => {
        await expect(
          check(createApiReply(200, [quiz("s1", status)])),
        ).rejects.toBeInstanceOf(OwnershipError);
      },
    );
  });

  describe("given no session", () => {
    it("rejects with an ownership error", async () => {
      await expect(check(createApiReply(401))).rejects.toBeInstanceOf(
        OwnershipError,
      );
    });
  });

  describe("given an API that cannot be reached", () => {
    it("passes the failure of the list on", async () => {
      await expect(check(createApiError("ERR_NETWORK"))).rejects.toThrow(
        "The owned quizzes could not be read",
      );
    });
  });
});
