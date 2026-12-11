import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { startNewVersion } from "./startNewVersion";

const start = (reply: AxiosAdapter) =>
  startNewVersion(
    createAccountHttp(routeRequests({ "POST /v1/survey/a%2F1/edit": reply })),
    "a/1",
  );

describe("startNewVersion()", () => {
  describe("given the owner of a published quiz", () => {
    it("asks for a new version with a JSON body and reads its survey", async () => {
      const reply = vi.fn(createApiReply(201, { id: "v2", title: "Quiz" }));

      await expect(start(reply)).resolves.toEqual({
        ok: true,
        surveyId: "v2",
      });
      expect(JSON.parse(reply.mock.calls[0][0].data as string)).toEqual({});
    });

    it("fails on an answer it cannot read", async () => {
      await expect(start(createApiReply(201, {}))).resolves.toEqual({
        ok: false,
        error: "failed",
      });
    });
  });

  describe("given a version already in progress", () => {
    it("gives that version", async () => {
      await expect(
        start(
          createApiReply(409, {
            statusCode: 409,
            message: "A new version is in progress.",
            context: { newVersionId: "v-open" },
          }),
        ),
      ).resolves.toEqual({ ok: true, surveyId: "v-open" });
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
      await expect(start(createApiReply(status))).resolves.toEqual({
        ok: false,
        error,
      });
    });

    it("fails when the API cannot be reached", async () => {
      await expect(start(createApiError("ERR_NETWORK"))).resolves.toEqual({
        ok: false,
        error: "failed",
      });
    });
  });
});
