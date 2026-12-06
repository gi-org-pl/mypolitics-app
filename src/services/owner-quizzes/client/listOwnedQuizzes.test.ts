import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { listOwnedQuizzes } from "./listOwnedQuizzes";

const QUIZ = {
  id: "a1",
  title: "Miasto, w którym chcę żyć",
  createdAt: "2026-12-01T10:00:00.000Z",
  algorithm: "default",
  version: "1",
  defaultLanguage: "pl",
  type: "COMMUNITY",
  isPublic: false,
  status: "DRAFT",
  reviewNote: "Pytanie 4 podpowiada odpowiedź.",
};

const list = (reply: AxiosAdapter) =>
  listOwnedQuizzes(
    createAccountHttp(routeRequests({ "GET /v1/account/me/surveys": reply })),
    "pl",
  );

describe("listOwnedQuizzes()", () => {
  describe("given a session", () => {
    it("asks in the language of the page", async () => {
      const reply = vi.fn(createApiReply(200, []));

      await list(reply);

      expect(reply.mock.calls[0][0].params).toEqual({ lang: "pl" });
    });

    it("reads the quizzes", async () => {
      await expect(list(createApiReply(200, [QUIZ]))).resolves.toEqual([
        {
          id: "a1",
          title: "Miasto, w którym chcę żyć",
          createdAt: "2026-12-01T10:00:00.000Z",
          isPublic: false,
          status: "DRAFT",
          reviewNote: "Pytanie 4 podpowiada odpowiedź.",
        },
      ]);
    });

    it("leaves out a quiz it cannot read and keeps the rest", async () => {
      const unreadable = { ...QUIZ, id: "a2", status: "ARCHIVED" };

      await expect(
        list(createApiReply(200, [unreadable, QUIZ])),
      ).resolves.toHaveLength(1);
    });
  });

  describe("given no session", () => {
    it.each([401, 404])("is null on %i", async (status) => {
      await expect(list(createApiReply(status))).resolves.toBeNull();
    });
  });

  describe("given a failure", () => {
    it.each([403, 500])("rejects on %i", async (status) => {
      await expect(list(createApiReply(status))).rejects.toThrow(
        "The owned quizzes could not be read",
      );
    });

    it("rejects when the API cannot be reached", async () => {
      await expect(list(createApiError("ERR_NETWORK"))).rejects.toThrow(
        "The owned quizzes could not be read",
      );
    });

    it("rejects an answer that is not a list", async () => {
      await expect(list(createApiReply(200, { items: [] }))).rejects.toThrow(
        "The owned quizzes are not a list",
      );
    });
  });
});
