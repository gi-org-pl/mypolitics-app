import { afterEach, describe, expect, it, vi } from "vitest";

import { getSessionStorageKey } from "./getSessionStorageKey";
import {
  FIXTURE_PROJECT_ID,
  FIXTURE_SURVEY_ID,
  storeSurveyRecord,
} from "./hasStartedSurvey.fixtures";
import { removeStoredSession } from "./removeStoredSession";
import { surveyProgressListeners } from "./surveyProgressListeners";

const PROJECT_ID = FIXTURE_PROJECT_ID;
const KEY = getSessionStorageKey(PROJECT_ID);
const SURVEY_KEY = getSessionStorageKey(FIXTURE_SURVEY_ID);
const SURVEY = { id: FIXTURE_SURVEY_ID, projectId: PROJECT_ID };

describe("removeStoredSession()", () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    surveyProgressListeners.clear();
  });

  describe("given a record in the storage of the browser and older copies under the key of the survey", () => {
    it("removes them all, and only the quiz's own", () => {
      storeSurveyRecord(PROJECT_ID, { answers: 1 });
      storeSurveyRecord(PROJECT_ID, { answers: 1, keyedBySurvey: true });
      storeSurveyRecord(PROJECT_ID, {
        answers: 1,
        fingerprint: null,
        storage: sessionStorage,
        keyedBySurvey: true,
      });
      localStorage.setItem("other", "kept");

      removeStoredSession(SURVEY);

      expect(localStorage.getItem(KEY)).toBeNull();
      expect(localStorage.getItem(SURVEY_KEY)).toBeNull();
      expect(sessionStorage.getItem(SURVEY_KEY)).toBeNull();
      expect(localStorage.getItem("other")).toBe("kept");
    });

    it("tells the start buttons", () => {
      const listener = vi.fn();

      surveyProgressListeners.add(listener);
      removeStoredSession(SURVEY);

      expect(listener).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no storage", () => {
    it("does not throw", () => {
      expect(() => removeStoredSession(SURVEY, [undefined])).not.toThrow();
    });
  });
});
