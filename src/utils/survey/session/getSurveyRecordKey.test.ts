import { describe, expect, it } from "vitest";

import { getProjectId } from "@/utils/survey/getProjectId";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveyRecordKey } from "./getSurveyRecordKey";

const PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";
const SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";

describe("getSurveyRecordKey()", () => {
  describe("given a quiz of a project", () => {
    it("is the key of the project, not of the survey", () => {
      expect(getSurveyRecordKey({ id: SURVEY_ID, projectId: PROJECT_ID })).toBe(
        getSessionStorageKey(PROJECT_ID),
      );
    });

    it("is the key the slug of the quiz names", () => {
      expect(getSurveyRecordKey({ id: SURVEY_ID, projectId: PROJECT_ID })).toBe(
        getSessionStorageKey(getProjectId("mypolitics") ?? ""),
      );
    });
  });

  describe("given a quiz without a project", () => {
    it("is the key of the quiz itself", () => {
      expect(getSurveyRecordKey({ id: SURVEY_ID })).toBe(
        getSessionStorageKey(SURVEY_ID),
      );
    });
  });
});
