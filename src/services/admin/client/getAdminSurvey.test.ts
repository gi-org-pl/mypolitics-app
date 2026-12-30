import type { AxiosAdapter } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getResultSections } from "@/services/api/client/getResultSections";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp as answering } from "@/utils/vitest/auth/createAccountHttp";

import { getAdminSurvey } from "./getAdminSurvey";

vi.mock("@/services/api/client/getResultSections");

const SURVEY_ID = "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b";

// A fictional quiz in review.
const surveyResponse = {
  id: SURVEY_ID,
  title: "Jak oszczędzać wodę w mieście?",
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
  beforeEach(() => {
    vi.mocked(getResultSections).mockResolvedValue([]);
  });

  describe("given a quiz with results", () => {
    it("reads its result modules, which the API sends apart", async () => {
      vi.mocked(getResultSections).mockResolvedValue([
        { id: "s1", type: "header", position: 0, orientationIds: ["o1"] },
      ]);

      const outcome = await getAdminSurvey(
        answering(
          createApiReply(200, {
            ...surveyResponse,
            orientations: [
              { id: "o1", type: "IDEOLOGY", generalName: "Ekologizm" },
            ],
          }),
        ),
        SURVEY_ID,
        "pl",
      );

      expect(
        outcome.kind === "read" && outcome.details.survey.resultModules,
      ).toMatchObject([{ type: "header", orientationIds: ["o1"] }]);
      expect(getResultSections).toHaveBeenCalledWith(SURVEY_ID, "pl", {
        signal: undefined,
      });
    });
  });

  describe("given result modules that could not be read", () => {
    it("fails, rather than giving a quiz without results", async () => {
      vi.mocked(getResultSections).mockResolvedValue(undefined);

      await expect(
        getAdminSurvey(
          answering(createApiReply(200, surveyResponse)),
          SURVEY_ID,
          "pl",
        ),
      ).resolves.toEqual({ kind: "failed" });
    });
  });

  describe("given a quiz of the API", () => {
    it("asks for it in the language with the cookie, and reads the quiz, its visibility and slugs", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, surveyResponse));

      const outcome = await getAdminSurvey(answering(adapter), SURVEY_ID, "pl");

      expect(outcome).toMatchObject({
        kind: "read",
        details: {
          survey: { id: SURVEY_ID, name: "Jak oszczędzać wodę w mieście?" },
          isPublic: true,
          slugs: ["oszczedzanie-wody", "woda"],
        },
      });

      const [config] = adapter.mock.calls[0];

      expect(config.url).toBe(`/v1/survey/${SURVEY_ID}`);
      expect(config.params).toEqual({ lang: "pl" });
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
