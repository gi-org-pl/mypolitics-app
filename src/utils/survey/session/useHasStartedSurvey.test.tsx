import { act, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { storeSurveyRecord } from "./hasStartedSurvey.fixtures";
import { notifySurveyProgress } from "./surveyProgressListeners";
import { useHasStartedSurvey } from "./useHasStartedSurvey";

const PROJECT_ID = "5ab50822-e95e-4c7c-a1d6-14aceb68f108";

const Probe = () => <>{String(useHasStartedSurvey("mypolitics"))}</>;

describe("useHasStartedSurvey()", () => {
  afterEach(() => localStorage.clear());

  describe("given a stored record with answers in the browser", () => {
    it("is true", () => {
      storeSurveyRecord("mypolitics", { answers: 2 });

      expect(
        renderHook(() => useHasStartedSurvey("mypolitics")).result.current,
      ).toBe(true);
    });
  });

  describe("given no record", () => {
    it("is false", () => {
      expect(
        renderHook(() => useHasStartedSurvey("mypolitics")).result.current,
      ).toBe(false);
    });
  });

  describe("when another tab changes the progress", () => {
    it("follows a storage event for the record of the quiz", () => {
      const { result } = renderHook(() => useHasStartedSurvey("mypolitics"));

      expect(result.current).toBe(false);

      act(() => {
        storeSurveyRecord("mypolitics", { answers: 2 });
        window.dispatchEvent(
          new StorageEvent("storage", {
            key: getSessionStorageKey(PROJECT_ID),
          }),
        );
      });

      expect(result.current).toBe(true);

      act(() => {
        localStorage.clear();
        window.dispatchEvent(new StorageEvent("storage", { key: null }));
      });

      expect(result.current).toBe(false);
    });

    it("ignores a storage event for another key", () => {
      const { result } = renderHook(() => useHasStartedSurvey("mypolitics"));

      act(() => {
        storeSurveyRecord("mypolitics", { answers: 2 });
        window.dispatchEvent(new StorageEvent("storage", { key: "other" }));
      });

      expect(result.current).toBe(false);
    });
  });

  describe("when the progress changes on this page", () => {
    it("follows it at once", () => {
      const { result } = renderHook(() => useHasStartedSurvey("mypolitics"));

      act(() => {
        storeSurveyRecord("mypolitics", { answers: 2 });
        notifySurveyProgress();
      });

      expect(result.current).toBe(true);
    });
  });

  describe("when prerendered", () => {
    it("is false whatever the storage of this machine holds, so the HTML is the default", () => {
      storeSurveyRecord("mypolitics", { answers: 2 });

      expect(renderToString(<Probe />)).toBe("false");
    });
  });
});
