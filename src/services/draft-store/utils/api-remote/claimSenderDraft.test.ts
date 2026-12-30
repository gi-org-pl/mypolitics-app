import { describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { claimSenderDraft } from "./claimSenderDraft";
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
  claimSenderDraft(
    createAccountHttp(routeRequests({ "GET /v1/account/me/surveys": reply })),
    "s1",
    "pl",
    { accountId: "account-1", isAdmin: false, isAuthor: true },
  );

const review = (status: string, ownerAccountId: string | null = null) =>
  createApiReply(200, {
    ...quiz("s1", status as "DRAFT"),
    type: "COMMUNITY",
    tags: [],
    ownerAccountId,
    previousVersionId: null,
  });

const setupAdmin = (
  read: ReturnType<typeof createApiReply>,
  owner = createApiReply(200, {}),
) => {
  const written: unknown[] = [];
  const adapter = routeRequests({
    "GET /v1/survey/s1/review": read,
    "PUT /v1/survey/s1/owner": owner,
  });
  const http = createAccountHttp((config) => {
    if (config.method === "put") written.push(JSON.parse(config.data));

    return adapter(config);
  });

  return {
    written,
    claim: (isAuthor = true) =>
      claimSenderDraft(http, "s1", "pl", {
        accountId: "account-1",
        isAdmin: true,
        isAuthor,
      }),
  };
};

describe("claimSenderDraft()", () => {
  describe("given an admin session's draft with no owner", () => {
    it("makes the admin its owner", async () => {
      const { claim, written } = setupAdmin(review("DRAFT"));

      await expect(claim()).resolves.toBeUndefined();
      expect(written).toEqual([
        { accountId: "account-1", reason: "Quiz utworzony w edytorze" },
      ]);
    });

    it("leaves it without an owner when it replaces another account's copy", async () => {
      const { claim, written } = setupAdmin(review("DRAFT"));

      await expect(claim(false)).resolves.toBeUndefined();
      expect(written).toEqual([]);
    });

    it("goes on when the account may own no survey", async () => {
      const { claim } = setupAdmin(review("DRAFT"), createApiReply(422));

      await expect(claim()).resolves.toBeUndefined();
    });

    it.each([
      ["cannot be reached", createApiError("ERR_NETWORK")],
      ["breaks", createApiReply(500)],
      ["met another change of the owner", createApiReply(409)],
      [
        "refuses the request itself",
        createApiReply(400, { violations: { reason: ["too long"] } }),
      ],
    ])("rejects when the owner's API %s", async (_, owner) => {
      const { claim } = setupAdmin(review("DRAFT"), owner);

      await expect(claim()).rejects.toThrow(
        "The new survey did not get its owner",
      );
    });
  });

  describe("given an admin session's draft with an owner", () => {
    it("writes nothing when it is the admin", async () => {
      const { claim, written } = setupAdmin(review("DRAFT", "account-1"));

      await expect(claim()).resolves.toBeUndefined();
      expect(written).toEqual([]);
    });

    it("rejects with an ownership error, and keeps the owner, when it is another account", async () => {
      const { claim, written } = setupAdmin(review("DRAFT", "account-2"));

      await expect(claim()).rejects.toBeInstanceOf(OwnershipError);
      expect(written).toEqual([]);
    });
  });

  describe("given an admin session and a survey that is not a draft", () => {
    it.each([
      ["a survey in review", review("READY_FOR_REVIEW")],
      ["a survey the API does not have", createApiReply(404)],
    ])("rejects with an ownership error for %s", async (_, reply) => {
      const { claim, written } = setupAdmin(reply);

      await expect(claim()).rejects.toBeInstanceOf(OwnershipError);
      expect(written).toEqual([]);
    });
  });

  describe("given an admin session and a survey that cannot be read", () => {
    it("rejects with a failure of its own", async () => {
      await expect(
        setupAdmin(createApiError("ERR_NETWORK")).claim(),
      ).rejects.toThrow("The new survey could not be read");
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
