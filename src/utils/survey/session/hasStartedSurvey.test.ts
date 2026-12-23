import { afterEach, describe, expect, it } from "vitest";

import { SURVEY_SESSION_MAX_AGE_MS } from "@/constants/survey";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { hasStartedSurvey } from "./hasStartedSurvey";
import {
  FIXTURE_SURVEY_ID,
  storeSurveyRecord,
} from "./hasStartedSurvey.fixtures";

const SLUG = "qt-2025";
const PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";

const started = (slug: string | undefined = SLUG) =>
  hasStartedSurvey(slug, localStorage);

describe("hasStartedSurvey()", () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  describe("given a record with answers in it", () => {
    it("is started", () => {
      storeSurveyRecord(SLUG, { answers: 3 });

      expect(started()).toBe(true);
    });

    it("is kept under the project of the quiz, so a new address does not lose it", () => {
      storeSurveyRecord(SLUG, { answers: 3 });

      expect(Object.keys(localStorage)).toEqual([
        `mypolitics:survey-session:${PROJECT_ID}`,
      ]);
    });

    it("is started for a record of the project's survey, which is not the project", () => {
      storeSurveyRecord(SLUG, { answers: 3, surveyId: FIXTURE_SURVEY_ID });

      expect(FIXTURE_SURVEY_ID).not.toBe(PROJECT_ID);
      expect(started()).toBe(true);
    });

    it("is started for a record of an older survey of the project, until the quiz drops it", () => {
      storeSurveyRecord(SLUG, {
        answers: 3,
        surveyId: "1f0e4c55-0c2b-4b39-9a51-2f5b8b0d7c11",
      });

      expect(started()).toBe(true);
    });

    it("is started for the slug in any letter case", () => {
      storeSurveyRecord(SLUG, { answers: 1 });

      expect(started("QT-2025")).toBe(true);
    });
  });

  describe("given a record with the categories confirmed and no answer yet", () => {
    it("is started", () => {
      storeSurveyRecord(SLUG, { areCategoriesConfirmed: true });

      expect(started()).toBe(true);
    });
  });

  describe("given a record with every answer in it", () => {
    it("is started while the result is being calculated", () => {
      storeSurveyRecord(SLUG, { answers: 3, phase: "results-calculation" });

      expect(started()).toBe(true);
    });

    it("is not started once the taker has seen the short results", () => {
      storeSurveyRecord(SLUG, {
        answers: 3,
        areCategoriesConfirmed: true,
        phase: "short-results",
      });

      expect(started()).toBe(false);
    });
  });

  describe("given a record with nothing done", () => {
    it("is not started", () => {
      storeSurveyRecord(SLUG);

      expect(started()).toBe(false);
    });
  });

  describe("given no record, as after the taker was sent to the result", () => {
    it("is not started", () => {
      expect(started()).toBe(false);
    });
  });

  describe("given a record that was last changed 30 days ago or more", () => {
    it("is started a little short of 30 days", () => {
      storeSurveyRecord(SLUG, {
        answers: 2,
        savedAt: Date.now() - SURVEY_SESSION_MAX_AGE_MS + 60_000,
      });

      expect(started()).toBe(true);
    });

    it("is not started after them", () => {
      storeSurveyRecord(SLUG, {
        answers: 2,
        savedAt: Date.now() - SURVEY_SESSION_MAX_AGE_MS - 60_000,
      });

      expect(started()).toBe(false);
    });

    it("leaves the expired record where it is, for the quiz to drop", () => {
      storeSurveyRecord(SLUG, {
        answers: 2,
        savedAt: Date.now() - SURVEY_SESSION_MAX_AGE_MS - 60_000,
      });
      started();

      expect(
        localStorage.getItem(getSessionStorageKey(PROJECT_ID)),
      ).not.toBeNull();
    });
  });

  describe("given a record that cannot be read", () => {
    it("is not started for a text that is not JSON", () => {
      localStorage.setItem(getSessionStorageKey(PROJECT_ID), "{broken");

      expect(started()).toBe(false);
    });

    it("is not started for a record of another version", () => {
      localStorage.setItem(
        getSessionStorageKey(PROJECT_ID),
        JSON.stringify({ version: 0, savedAt: 1, fingerprint: "a", state: {} }),
      );

      expect(started()).toBe(false);
    });

    it("is not started for a record without a fingerprint", () => {
      storeSurveyRecord(SLUG, { answers: 2, fingerprint: null });

      expect(started()).toBe(false);
    });
  });

  describe("given a record an earlier version of the app kept under the key of the survey", () => {
    it("is not started for one in the storage kept for good, until the quiz moves it", () => {
      storeSurveyRecord(SLUG, { answers: 2, keyedBySurvey: true });

      expect(started()).toBe(false);
    });

    it("is not started for one in the storage of the tab", () => {
      storeSurveyRecord(SLUG, {
        answers: 2,
        fingerprint: null,
        storage: sessionStorage,
        keyedBySurvey: true,
      });

      expect(started()).toBe(false);
    });
  });

  describe("given a quiz the app does not know", () => {
    it("is not started", () => {
      storeSurveyRecord(SLUG, { answers: 2 });

      expect(started("no-such-quiz")).toBe(false);
      expect(hasStartedSurvey(undefined, localStorage)).toBe(false);
    });
  });

  describe("given a quiz of the API whose slug names no project", () => {
    const API_PROJECT_ID = "project-of-the-api";

    it("is started by the record of the project the caller gives", () => {
      storeSurveyRecord(API_PROJECT_ID, { answers: 2 });

      expect(hasStartedSurvey("woda", localStorage, API_PROJECT_ID)).toBe(true);
      expect(hasStartedSurvey("woda", localStorage)).toBe(false);
    });

    it("is not started by the record of another project", () => {
      storeSurveyRecord(SLUG, { answers: 2 });

      expect(hasStartedSurvey("woda", localStorage, API_PROJECT_ID)).toBe(
        false,
      );
    });
  });

  describe("given no storage", () => {
    it("is not started", () => {
      storeSurveyRecord(SLUG, { answers: 2 });

      expect(hasStartedSurvey(SLUG, undefined)).toBe(false);
    });
  });
});
