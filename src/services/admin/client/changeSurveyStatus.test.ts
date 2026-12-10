import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { changeSurveyStatus } from "./changeSurveyStatus";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

describe("changeSurveyStatus()", () => {
  describe.each([
    ["publish", "PUBLISHED", "Zgodny z zasadami myPolitics.", null],
    ["send back", "BACK_FOR_FIXES", "Popraw pytanie 4.", "Popraw pytanie 4."],
    ["reject", "REJECTED", "Quiz obraża.", "Quiz obraża."],
    ["remove", "REMOVED", "Wynik liczy się źle.", "Wynik liczy się źle."],
  ] as const)(
    "when a reviewer moves to %s",
    (_, status, reason, reviewNote) => {
      it("puts the status and the reason, and reads the status and note after", async () => {
        const adapter = vi.fn<AxiosAdapter>(
          createApiReply(200, { surveyId: SURVEY_ID, status, reviewNote }),
        );

        await expect(
          changeSurveyStatus(answering(adapter), SURVEY_ID, status, reason),
        ).resolves.toEqual({
          kind: "changed",
          change: { status, reviewNote: reviewNote ?? undefined },
        });

        const [config] = adapter.mock.calls[0];

        expect(config.method).toBe("put");
        expect(config.url).toBe(`/v1/survey/${SURVEY_ID}/status`);
        expect(JSON.parse(config.data)).toEqual({ status, reason });
        expect(config.withCredentials).toBe(true);
      });
    },
  );

  describe("given a move the status does not allow", () => {
    it("is a conflict with the words of the API", async () => {
      await expect(
        changeSurveyStatus(
          answering(
            createApiReply(409, {
              statusCode: 409,
              message: "This status change is not allowed.",
            }),
          ),
          SURVEY_ID,
          "PUBLISHED",
          "OK",
        ),
      ).resolves.toEqual({
        kind: "conflict",
        message: "This status change is not allowed.",
      });
    });
  });

  describe("given an account without the reviewer role", () => {
    it("is reviewer-required", async () => {
      await expect(
        changeSurveyStatus(
          answering(
            createApiReply(403, {
              statusCode: 403,
              message:
                "Only a reviewer can publish, send back, reject or remove a survey.",
            }),
          ),
          SURVEY_ID,
          "PUBLISHED",
          "OK",
        ),
      ).resolves.toEqual({ kind: "reviewer-required" });
    });
  });

  describe("given an admin in a password session", () => {
    it("still asks for Google", async () => {
      await expect(
        changeSurveyStatus(
          answering(
            createApiReply(403, {
              statusCode: 403,
              message: "Forbidden",
              context: { reason: "google_sign_in_required" },
            }),
          ),
          SURVEY_ID,
          "PUBLISHED",
          "OK",
        ),
      ).resolves.toEqual({ kind: "google-required" });
    });
  });

  describe("given an answer the app cannot read", () => {
    it("fails", async () => {
      await expect(
        changeSurveyStatus(
          answering(createApiReply(200, {})),
          SURVEY_ID,
          "PUBLISHED",
          "OK",
        ),
      ).resolves.toEqual({ kind: "failed" });
    });
  });
});
