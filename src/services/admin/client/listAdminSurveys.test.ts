import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { listAdminSurveys } from "./listAdminSurveys";

describe("listAdminSurveys()", () => {
  describe("given the list of the API", () => {
    it("asks /v1/survey/all with the cookie and lists the quizzes", async () => {
      const adapter = vi.fn<AxiosAdapter>(
        createApiReply(200, [{ id: "a", title: "Quiz A", status: "DRAFT" }]),
      );

      await expect(listAdminSurveys(answering(adapter))).resolves.toEqual({
        kind: "listed",
        surveys: [{ id: "a", title: "Quiz A", status: "DRAFT" }],
      });

      const [config] = adapter.mock.calls[0];
      expect(config.url).toBe("/v1/survey/all");
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given a refusal", () => {
    it("is the failure it means", async () => {
      await expect(
        listAdminSurveys(
          answering(
            createApiReply(403, {
              context: { reason: "google_sign_in_required" },
            }),
          ),
        ),
      ).resolves.toEqual({ kind: "google-required" });
    });
  });

  describe("given an answer that is not a list", () => {
    it("fails", async () => {
      await expect(
        listAdminSurveys(answering(createApiReply(200, { data: [] }))),
      ).resolves.toEqual({ kind: "failed" });
    });
  });
});
