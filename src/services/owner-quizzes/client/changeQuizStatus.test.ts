import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { changeQuizStatus } from "./changeQuizStatus";

const change = (
  reply: AxiosAdapter,
  status: "IN_REVIEW" | "DRAFT" = "IN_REVIEW",
) =>
  changeQuizStatus(
    createAccountHttp(routeRequests({ "PUT /v1/survey/a%2F1/status": reply })),
    "a/1",
    status,
  );

describe("changeQuizStatus()", () => {
  describe("given the owner", () => {
    it.each([
      "IN_REVIEW",
      "DRAFT",
    ] as const)("sends the status %s", async (status) => {
      const reply = vi.fn(
        createApiReply(200, { surveyId: "a/1", status, reviewNote: null }),
      );

      await change(reply, status);

      expect(JSON.parse(reply.mock.calls[0][0].data as string)).toEqual({
        status,
      });
    });

    it("reads where the quiz is now", async () => {
      await expect(
        change(
          createApiReply(200, {
            surveyId: "a/1",
            status: "IN_REVIEW",
            reviewNote: null,
          }),
        ),
      ).resolves.toEqual({ ok: true, status: "IN_REVIEW", reviewNote: null });
    });

    it("fails on an answer it cannot read", async () => {
      await expect(change(createApiReply(200, {}))).resolves.toEqual({
        ok: false,
        error: "failed",
      });
    });
  });

  describe("given a refusal", () => {
    it.each([
      [401, "signed-out"],
      [403, "forbidden"],
      [404, "not-found"],
      [409, "conflict"],
      [500, "failed"],
    ])("names %i as %s", async (status, error) => {
      await expect(change(createApiReply(status))).resolves.toEqual({
        ok: false,
        error,
      });
    });

    it("fails when the API cannot be reached", async () => {
      await expect(change(createApiError("ERR_NETWORK"))).resolves.toEqual({
        ok: false,
        error: "failed",
      });
    });
  });
});
