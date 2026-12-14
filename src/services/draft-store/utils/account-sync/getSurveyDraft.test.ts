import type { AxiosAdapter } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { apiClient } from "@/services/api/client/apiClient";
import { SurveyLoadStatus } from "@/types/survey";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeResultSections } from "@/utils/vitest/api/routeResultSections";

import { getSurveyDraft } from "./getSurveyDraft";

const SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";

const draftResponse = {
  id: SURVEY_ID,
  title: "Szkic",
  description: "",
  type: "COMMUNITY",
  status: "DRAFT",
  defaultLanguage: "pl",
  supportedLanguages: ["pl"],
  categories: [],
  orientations: [],
  questions: [
    { id: "q1", text: "Stwierdzenie.", status: "LIVE", possibleAnswers: [] },
  ],
};

const adapter = vi.fn<AxiosAdapter>();
const sectionsAdapter = vi.fn<AxiosAdapter>();
const defaultAdapter = apiClient.defaults.adapter;

describe("getSurveyDraft()", () => {
  beforeEach(() => {
    adapter.mockReset();
    sectionsAdapter.mockReset();
    sectionsAdapter.mockImplementation(createApiReply(200, []));
    apiClient.defaults.adapter = routeResultSections(adapter, sectionsAdapter);
  });

  afterAll(() => {
    apiClient.defaults.adapter = defaultAdapter;
  });

  describe("given a draft that is still being written", () => {
    it("reads it in the language asked for, with its question without answers", async () => {
      adapter.mockImplementation(createApiReply(200, draftResponse));

      const result = await getSurveyDraft(SURVEY_ID, "pl");

      expect(adapter.mock.calls[0][0].params).toEqual({ lang: "pl" });
      expect(result.status).toBe(SurveyLoadStatus.Ready);
      expect(
        result.status === SurveyLoadStatus.Ready &&
          result.survey.questions.map(({ id }) => id),
      ).toEqual(["q1"]);
    });
  });

  describe("given result sections that cannot be read", () => {
    it("fails rather than read the draft without its modules", async () => {
      adapter.mockImplementation(createApiReply(200, draftResponse));
      sectionsAdapter.mockImplementation(createApiReply(500));

      await expect(getSurveyDraft(SURVEY_ID, "pl")).resolves.toEqual({
        status: SurveyLoadStatus.Failed,
      });
    });
  });

  describe("given a survey that cannot be read", () => {
    it("is not found when the API has none", async () => {
      adapter.mockImplementation(createApiReply(404));

      await expect(getSurveyDraft(SURVEY_ID, "pl")).resolves.toEqual({
        status: SurveyLoadStatus.NotFound,
      });
    });

    it("fails when the API cannot be reached", async () => {
      adapter.mockImplementation(createApiError("ERR_NETWORK"));

      await expect(getSurveyDraft(SURVEY_ID, "pl")).resolves.toEqual({
        status: SurveyLoadStatus.Failed,
      });
    });
  });
});
