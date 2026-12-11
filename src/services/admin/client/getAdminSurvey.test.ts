import type { AxiosAdapter } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { getAdminSurvey } from "./getAdminSurvey";

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

// A fictional quiz in review.
const surveyResponse = {
  id: SURVEY_ID,
  title: "Jak oszczędzać wodę w mieście?",
  description: "Pięć pytań o wodę.",
  isPublic: true,
  slugs: ["oszczedzanie-wody", "woda"],
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  questions: [
    {
      id: "q1",
      text: "Miasto powinno zbierać deszczówkę.",
      possibleAnswers: [{ id: "a1", text: "Tak", weight: 2 }],
    },
  ],
};

describe("getAdminSurvey()", () => {
  describe("given a quiz of the API", () => {
    it("asks for every part in the language with the cookie, and reads the quiz, its description, visibility and slugs", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, surveyResponse));

      const outcome = await getAdminSurvey(answering(adapter), SURVEY_ID, "pl");

      expect(outcome).toMatchObject({
        kind: "read",
        details: {
          survey: { id: SURVEY_ID, name: "Jak oszczędzać wodę w mieście?" },
          description: "Pięć pytań o wodę.",
          isPublic: true,
          slugs: ["oszczedzanie-wody", "woda"],
        },
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}`);
      expect(config.params).toEqual({ all: true, lang: "pl" });
      expect(config.withCredentials).toBe(true);
    });
  });

  describe("given a quiz that does not say whether it is listed", () => {
    it("leaves it unknown", async () => {
      const { isPublic: _, ...unsaid } = surveyResponse;
      const outcome = await getAdminSurvey(
        answering(createApiReply(200, unsaid)),
        SURVEY_ID,
        "pl",
      );

      expect(outcome.kind === "read" && outcome.details.isPublic).toBe(
        undefined,
      );
    });
  });

  describe("given a quiz without a question that can be asked", () => {
    it("is not found", async () => {
      await expect(
        getAdminSurvey(
          answering(createApiReply(200, { ...surveyResponse, questions: [] })),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });

  describe("given an answer that is not a quiz", () => {
    it("fails", async () => {
      await expect(
        getAdminSurvey(answering(createApiReply(200, "nope")), SURVEY_ID, "pl"),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given no such quiz", () => {
    it("is not found", async () => {
      await expect(
        getAdminSurvey(answering(createApiReply(404, {})), SURVEY_ID, "pl"),
      ).resolves.toEqual({ kind: "not-found" });
    });
  });
});
