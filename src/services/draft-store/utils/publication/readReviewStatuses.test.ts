import { describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readReviewStatuses } from "./readReviewStatuses";

const item = (id: string, status: string, reviewNote: string | null = null) =>
  createApiReply(200, {
    id,
    title: "Quiz",
    type: "COMMUNITY",
    status,
    isPublic: status === "PUBLISHED",
    tags: [],
    ownerAccountId: null,
    previousVersionId: null,
    reviewNote,
    createdAt: "2026-12-13T08:00:00.000Z",
  });

const read = (
  routes: Record<string, ReturnType<typeof createApiReply>>,
  ids: string[],
) => readReviewStatuses(createAccountHttp(routeRequests(routes)), ids);

describe("readReviewStatuses()", () => {
  describe("given copies the API shows", () => {
    it("gives the status of each, in the editor's words", async () => {
      await expect(
        read(
          {
            "GET /v1/survey/a/review": item("a", "PUBLISHED"),
            "GET /v1/survey/b/review": item("b", "REJECTED", "Obraża."),
          },
          ["a", "b"],
        ),
      ).resolves.toEqual([
        {
          surveyId: "a",
          status: "approved",
          isPublic: true,
          reviewNote: undefined,
        },
        {
          surveyId: "b",
          status: "rejected",
          isPublic: false,
          reviewNote: "Obraża.",
        },
      ]);
    });
  });

  describe("given a copy the API does not have or does not show", () => {
    it.each([404, 403])("leaves it out for %s", async (status) => {
      await expect(
        read(
          {
            "GET /v1/survey/a/review": item("a", "DRAFT"),
            "GET /v1/survey/b/review": createApiReply(status),
          },
          ["a", "b"],
        ),
      ).resolves.toMatchObject([{ surveyId: "a", status: "draft" }]);
    });
  });

  describe("given no copies", () => {
    it("asks nothing and gives none", async () => {
      await expect(read({}, [])).resolves.toEqual([]);
    });
  });

  describe("given a session that ended", () => {
    it("is signed-out", async () => {
      await expect(
        read({ "GET /v1/survey/a/review": createApiReply(401) }, ["a"]),
      ).resolves.toBe("signed-out");
    });
  });

  describe("given an API that cannot be reached", () => {
    it("rejects", async () => {
      await expect(
        read({ "GET /v1/survey/a/review": createApiError("ERR_NETWORK") }, [
          "a",
        ]),
      ).rejects.toThrow("The statuses of the copies could not be read");
    });
  });
});
