import { afterEach, describe, expect, it, vi } from "vitest";

import { SURVEY_SESSION_MAX_AGE_MS } from "@/constants/survey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { dropStaleSurveyProgress } from "./dropStaleSurveyProgress";
import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveyFingerprint } from "./getSurveyFingerprint";
import { hasStartedSurvey } from "./hasStartedSurvey";
import {
  FIXTURE_SURVEY_ID,
  storeSurveyRecord,
} from "./hasStartedSurvey.fixtures";
import {
  notifySurveyProgress,
  surveyProgressListeners,
} from "./surveyProgressListeners";

const PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";
// The identity quiz as the API reads it: its latest survey, of its project.
const survey = createSurvey({ id: FIXTURE_SURVEY_ID, projectId: PROJECT_ID });
// The record is kept under the project; an earlier version of the app kept
// it under the survey.
const KEY = getSessionStorageKey(PROJECT_ID);
const SURVEY_KEY = getSessionStorageKey(FIXTURE_SURVEY_ID);

describe("dropStaleSurveyProgress()", () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    surveyProgressListeners.clear();
  });

  describe("given a record made for this very quiz", () => {
    it("keeps it", () => {
      storeSurveyRecord("mypolitics", {
        answers: 2,
        fingerprint: getSurveyFingerprint(survey),
      });

      dropStaleSurveyProgress(survey);

      expect(localStorage.getItem(KEY)).not.toBeNull();
    });
  });

  describe("given a record made for another version of the quiz", () => {
    it("removes it and tells the start buttons", () => {
      const listener = vi.fn();

      storeSurveyRecord("mypolitics", { answers: 2, fingerprint: "older" });
      surveyProgressListeners.add(listener);

      dropStaleSurveyProgress(survey);

      expect(localStorage.getItem(KEY)).toBeNull();
      expect(listener).toHaveBeenCalled();
    });
  });

  describe("given an expired record", () => {
    it("removes it", () => {
      storeSurveyRecord("mypolitics", {
        answers: 2,
        fingerprint: getSurveyFingerprint(survey),
        savedAt: Date.now() - SURVEY_SESSION_MAX_AGE_MS - 60_000,
      });

      dropStaleSurveyProgress(survey);

      expect(localStorage.getItem(KEY)).toBeNull();
    });
  });

  describe("given a record that cannot be read", () => {
    it("removes it", () => {
      localStorage.setItem(KEY, "{broken");

      dropStaleSurveyProgress(survey);

      expect(localStorage.getItem(KEY)).toBeNull();
    });
  });

  describe("given a record of the storage of the tab", () => {
    it("moves it to the storage of the browser, under the key of the project", () => {
      const { email, resultState, ...state } = createStartedSession(survey, 2);

      sessionStorage.setItem(SURVEY_KEY, JSON.stringify({ state, version: 1 }));

      dropStaleSurveyProgress(survey);

      expect(sessionStorage.getItem(SURVEY_KEY)).toBeNull();
      expect(localStorage.getItem(KEY)).toContain(getSurveyFingerprint(survey));
      expect(hasStartedSurvey("mypolitics", localStorage)).toBe(true);
    });
  });

  describe("given a record kept for good under the key of the survey", () => {
    it("moves it under the key of the project, so the start buttons offer to continue", () => {
      const listener = vi.fn();

      storeSurveyRecord("mypolitics", {
        answers: 2,
        fingerprint: getSurveyFingerprint(survey),
        keyedBySurvey: true,
      });
      surveyProgressListeners.add(listener);

      expect(hasStartedSurvey("mypolitics", localStorage)).toBe(false);

      dropStaleSurveyProgress(survey);

      expect(localStorage.getItem(SURVEY_KEY)).toBeNull();
      expect(localStorage.getItem(KEY)).toContain(getSurveyFingerprint(survey));
      expect(listener).toHaveBeenCalled();
      expect(hasStartedSurvey("mypolitics", localStorage)).toBe(true);
    });

    it("removes it when it was made for another version of the quiz", () => {
      storeSurveyRecord("mypolitics", {
        answers: 2,
        fingerprint: "older",
        keyedBySurvey: true,
      });

      dropStaleSurveyProgress(survey);

      expect(localStorage.getItem(SURVEY_KEY)).toBeNull();
      expect(localStorage.getItem(KEY)).toBeNull();
    });
  });

  describe("given a record of an older survey of the project", () => {
    it("removes it", () => {
      storeSurveyRecord("mypolitics", {
        answers: 2,
        fingerprint: getSurveyFingerprint(survey),
        surveyId: "1f0e4c55-0c2b-4b39-9a51-2f5b8b0d7c11",
      });

      dropStaleSurveyProgress(survey);

      expect(localStorage.getItem(KEY)).toBeNull();
      expect(hasStartedSurvey("mypolitics", localStorage)).toBe(false);
    });
  });

  describe("given a record of the tab that names a question the quiz does not have", () => {
    it("removes it instead of moving it", () => {
      const { email, resultState, ...state } = createStartedSession(survey, 2);

      sessionStorage.setItem(
        SURVEY_KEY,
        JSON.stringify({
          state: { ...state, entries: [{ questionId: "gone", answerId: "x" }] },
          version: 1,
        }),
      );

      dropStaleSurveyProgress(survey);

      expect(sessionStorage.getItem(SURVEY_KEY)).toBeNull();
      expect(localStorage.getItem(KEY)).toBeNull();
    });
  });

  describe("given no storage", () => {
    it("does nothing and does not throw", () => {
      vi.stubGlobal("localStorage", undefined);

      expect(() => dropStaleSurveyProgress(survey)).not.toThrow();

      vi.unstubAllGlobals();
    });
  });

  describe("when told about a change", () => {
    it("calls every listener", () => {
      const first = vi.fn();
      const second = vi.fn();

      surveyProgressListeners.add(first);
      surveyProgressListeners.add(second);
      notifySurveyProgress();

      expect(first).toHaveBeenCalledTimes(1);
      expect(second).toHaveBeenCalledTimes(1);
    });
  });
});
