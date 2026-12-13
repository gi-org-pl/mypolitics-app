import { describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { assertSenderDraft } from "./assertSenderDraft";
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
  assertSenderDraft(
    createAccountHttp(routeRequests({ "GET /v1/account/me/surveys": reply })),
    "s1",
    "pl",
    { accountId: "account-1", isAdmin: false },
  );

const review = (status: string, ownerAccountId: string | null = null) =>
  createApiReply(200, {
    ...quiz("s1", status as "DRAFT"),
    type: "COMMUNITY",
    tags: [],
    ownerAccountId,
    previousVersionId: null,
  });

const checkAsAdmin = (reply: ReturnType<typeof createApiReply>) =>
  assertSenderDraft(
    createAccountHttp(routeRequests({ "GET /v1/survey/s1/review": reply })),
    "s1",
    "pl",
    { accountId: "account-1", isAdmin: true },
  );

describe("assertSenderDraft()", () => {
  describe("given an admin session", () => {
    it.each([
      ["a draft with no owner", review("DRAFT")],
      ["a draft the admin owns", review("DRAFT", "account-1")],
    ])("resolves for %s", async (_, reply) => {
      await expect(checkAsAdmin(reply)).resolves.toBeUndefined();
    });

    it.each([
      ["a draft of another account", review("DRAFT", "account-2")],
      ["a survey in review", review("READY_FOR_REVIEW")],
      ["a survey the API does not have", createApiReply(404)],
    ])("rejects with an ownership error for %s", async (_, reply) => {
      await expect(checkAsAdmin(reply)).rejects.toBeInstanceOf(OwnershipError);
    });

    it("rejects with a failure of its own when the survey cannot be read", async () => {
      await expect(checkAsAdmin(createApiError("ERR_NETWORK"))).rejects.toThrow(
        "The new survey could not be read",
      );
    });
  });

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
