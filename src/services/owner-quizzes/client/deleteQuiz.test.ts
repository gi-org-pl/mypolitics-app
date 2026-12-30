import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { deleteQuiz } from "./deleteQuiz";

const remove = (reply: AxiosAdapter) =>
  deleteQuiz(
    createAccountHttp(routeRequests({ "DELETE /v1/survey/a%2F1": reply })),
    "a/1",
  );

describe("deleteQuiz()", () => {
  describe("given the owner's draft", () => {
    it("deletes it with the session", async () => {
      const reply = vi.fn(createApiReply(204));

      await expect(remove(reply)).resolves.toEqual({ ok: true });
      expect(reply.mock.calls[0][0].withCredentials).toBe(true);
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
      await expect(remove(createApiReply(status))).resolves.toEqual({
        ok: false,
        error,
      });
    });

    it("is unreachable when no answer comes", async () => {
      await expect(remove(createApiError("ERR_NETWORK"))).resolves.toEqual({
        ok: false,
        error: "unreachable",
      });
    });
  });
});
