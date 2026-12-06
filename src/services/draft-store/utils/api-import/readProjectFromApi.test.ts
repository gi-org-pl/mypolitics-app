import { describe, expect, it, vi } from "vitest";

import { SurveyLoadStatus } from "@/types/survey";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { readProjectFromApi } from "./readProjectFromApi";

const readSurvey = vi.fn(async () => ({
  status: SurveyLoadStatus.Ready,
  survey: {
    ...identityQuiz,
    defaultLanguage: "pl",
    supportedLanguages: ["pl"],
  },
}));

describe("readProjectFromApi()", () => {
  describe("given a project that names its latest survey", () => {
    it("reads that survey as a draft", async () => {
      const readProject = async () => ({
        status: SurveyLoadStatus.Ready,
        project: { id: "p", latestSurveyId: identityQuiz.id },
      });
      const result = await readProjectFromApi("p", readProject, readSurvey);

      expect(readSurvey).toHaveBeenCalledWith(identityQuiz.id, "pl");
      expect(result.ok && result.draft.id).toBe(identityQuiz.id);
    });
  });

  describe("given a project with no survey to take", () => {
    it("answers not-found", async () => {
      const readProject = async () => ({
        status: SurveyLoadStatus.Ready,
        project: { id: "p" },
      });

      expect(await readProjectFromApi("p", readProject, readSurvey)).toEqual({
        ok: false,
        error: "not-found",
      });
    });
  });

  describe("given a project the API does not have, or a failed reply", () => {
    it("answers not-found and failed", async () => {
      expect(
        await readProjectFromApi("p", async () => ({
          status: SurveyLoadStatus.NotFound,
        })),
      ).toEqual({ ok: false, error: "not-found" });
      expect(
        await readProjectFromApi("p", async () => ({
          status: SurveyLoadStatus.Failed,
        })),
      ).toEqual({ ok: false, error: "failed" });
    });
  });
});
