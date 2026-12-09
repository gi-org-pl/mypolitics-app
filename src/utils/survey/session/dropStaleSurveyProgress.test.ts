import { afterEach, describe, expect, it, vi } from "vitest";

import { SURVEY_SESSION_MAX_AGE_MS } from "@/constants/survey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { dropStaleSurveyProgress } from "./dropStaleSurveyProgress";
import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveyFingerprint } from "./getSurveyFingerprint";
import { storeSurveyRecord } from "./hasStartedSurvey.fixtures";
import {
  notifySurveyProgress,
  surveyProgressListeners,
} from "./surveyProgressListeners";

const survey = createSurvey({ id: "5ab50822-e95e-4c7c-a1d6-14aceb68f108" });
const KEY = getSessionStorageKey(survey.id);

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
    it("moves it to the storage of the browser", () => {
      const { email, resultState, ...state } = createStartedSession(survey, 2);

      sessionStorage.setItem(KEY, JSON.stringify({ state, version: 1 }));

      dropStaleSurveyProgress(survey);

      expect(sessionStorage.getItem(KEY)).toBeNull();
      expect(localStorage.getItem(KEY)).toContain(getSurveyFingerprint(survey));
    });
  });

  describe("given a record of the tab that names a question the quiz does not have", () => {
    it("removes it instead of moving it", () => {
      const { email, resultState, ...state } = createStartedSession(survey, 2);

      sessionStorage.setItem(
        KEY,
        JSON.stringify({
          state: { ...state, entries: [{ questionId: "gone", answerId: "x" }] },
          version: 1,
        }),
      );

      dropStaleSurveyProgress(survey);

      expect(sessionStorage.getItem(KEY)).toBeNull();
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
