import { afterEach, describe, expect, it, vi } from "vitest";

import { getSessionStorageKey } from "./getSessionStorageKey";
import {
  FIXTURE_SURVEY_ID,
  storeSurveyRecord,
} from "./hasStartedSurvey.fixtures";
import { removeStoredSession } from "./removeStoredSession";
import { surveyProgressListeners } from "./surveyProgressListeners";

const PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";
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
      storeSurveyRecord("mypolitics", { answers: 1 });
      storeSurveyRecord("mypolitics", { answers: 1, keyedBySurvey: true });
      storeSurveyRecord("mypolitics", {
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
