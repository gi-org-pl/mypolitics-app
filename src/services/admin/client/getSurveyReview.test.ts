import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { getSurveyReview } from "./getSurveyReview";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

// A fictional quiz as the review state of the API gives it.
const REVIEW = {
  id: SURVEY_ID,
  title: "Jak oszczędzać wodę w mieście?",
  type: "COMMUNITY",
  status: "BACK_FOR_FIXES",
  isPublic: false,
  tags: ["economy"],
  ownerAccountId: null,
  previousVersionId: null,
  reviewNote: "Popraw pytanie 3.",
  createdAt: "2026-12-01T10:00:00.000Z",
};

describe("getSurveyReview()", () => {
  describe("given a quiz of the API", () => {
    it("reads it with the cookie, from the review endpoint of the quiz", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, REVIEW));

      await expect(
        getSurveyReview(answering(adapter), SURVEY_ID),
      ).resolves.toEqual({
        kind: "read",
        item: expect.objectContaining({
          id: SURVEY_ID,
          status: "BACK_FOR_FIXES",
          reviewNote: "Popraw pytanie 3.",
          tags: ["economy"],
        }),
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}/review`);
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given an answer that is not a quiz of the queue", () => {
    it.each([
      ["a status the app does not know", { ...REVIEW, status: "SOON" }],
      ["no quiz at all", []],
    ])("fails given %s", async (_, body) => {
      await expect(
        getSurveyReview(answering(createApiReply(200, body)), SURVEY_ID),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given a refusal", () => {
    it.each([
      [401, {}, "signed-out"],
      [403, {}, "forbidden"],
      [
        403,
        { context: { reason: "google_sign_in_required" } },
        "google-required",
      ],
      [404, {}, "not-found"],
      [500, {}, "failed"],
    ])("is the failure it means (%i)", async (status, body, kind) => {
      await expect(
        getSurveyReview(answering(createApiReply(status, body)), SURVEY_ID),
      ).resolves.toEqual({ kind });
    });
  });
});
