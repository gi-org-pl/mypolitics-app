import { afterEach, describe, expect, it, vi } from "vitest";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { storeSurveyRecord } from "./hasStartedSurvey.fixtures";
import { removeStoredSession } from "./removeStoredSession";
import { surveyProgressListeners } from "./surveyProgressListeners";

const PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";
const KEY = getSessionStorageKey(PROJECT_ID);

describe("removeStoredSession()", () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    surveyProgressListeners.clear();
  });

  describe("given a record in the storage of the browser and one in the tab's", () => {
    it("removes both, and only the quiz's own", () => {
      storeSurveyRecord("mypolitics", { answers: 1 });
      storeSurveyRecord("mypolitics", {
        answers: 1,
        fingerprint: null,
        storage: sessionStorage,
      });
      localStorage.setItem("other", "kept");

      removeStoredSession(PROJECT_ID);

      expect(localStorage.getItem(KEY)).toBeNull();
      expect(sessionStorage.getItem(KEY)).toBeNull();
      expect(localStorage.getItem("other")).toBe("kept");
    });

    it("tells the start buttons", () => {
      const listener = vi.fn();

      surveyProgressListeners.add(listener);
      removeStoredSession(PROJECT_ID);

      expect(listener).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no storage", () => {
    it("does not throw", () => {
      expect(() => removeStoredSession(PROJECT_ID, [undefined])).not.toThrow();
    });
  });
});
