import { afterEach, describe, expect, it } from "vitest";

import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { hasStartedSurvey } from "./hasStartedSurvey";
import { storeSurveyRecord } from "./hasStartedSurvey.fixtures";

const SLUG = "mypolitics";

describe("hasStartedSurvey()", () => {
  afterEach(() => sessionStorage.clear());

  describe("given a record with answers in it", () => {
    it("is started", () => {
      storeSurveyRecord(SLUG, { answers: 3 });

      expect(hasStartedSurvey(SLUG, getSafeSessionStorage())).toBe(true);
    });

    it("is started for the slug in any letter case", () => {
      storeSurveyRecord(SLUG, { answers: 1 });

      expect(hasStartedSurvey("MyPolitics", getSafeSessionStorage())).toBe(
        true,
      );
    });
  });

  describe("given a record with the categories confirmed and no answer yet", () => {
    it("is started", () => {
      storeSurveyRecord(SLUG, { areCategoriesConfirmed: true });

      expect(hasStartedSurvey(SLUG, getSafeSessionStorage())).toBe(true);
    });
  });

  describe("given a record with nothing done", () => {
    it("is not started", () => {
      storeSurveyRecord(SLUG);

      expect(hasStartedSurvey(SLUG, getSafeSessionStorage())).toBe(false);
    });
  });

  describe("given no record, as after the taker was sent to the result", () => {
    it("is not started", () => {
      expect(hasStartedSurvey(SLUG, getSafeSessionStorage())).toBe(false);
    });
  });

  describe("given a record that cannot be read", () => {
    it("is not started for a text that is not JSON", () => {
      const projectId = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";

      sessionStorage.setItem(getSessionStorageKey(projectId), "{broken");

      expect(hasStartedSurvey(SLUG, getSafeSessionStorage())).toBe(false);
    });

    it("is not started for a record of another version", () => {
      const projectId = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";

      sessionStorage.setItem(
        getSessionStorageKey(projectId),
        JSON.stringify({ version: 0, state: {} }),
      );

      expect(hasStartedSurvey(SLUG, getSafeSessionStorage())).toBe(false);
    });
  });

  describe("given a quiz the app does not know", () => {
    it("is not started", () => {
      storeSurveyRecord(SLUG, { answers: 2 });

      expect(hasStartedSurvey("no-such-quiz", getSafeSessionStorage())).toBe(
        false,
      );
      expect(hasStartedSurvey(undefined, getSafeSessionStorage())).toBe(false);
    });
  });

  describe("given no storage", () => {
    it("is not started", () => {
      storeSurveyRecord(SLUG, { answers: 2 });

      expect(hasStartedSurvey(SLUG, undefined)).toBe(false);
    });
  });
});
