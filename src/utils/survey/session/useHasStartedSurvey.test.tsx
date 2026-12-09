import { renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { storeSurveyRecord } from "./hasStartedSurvey.fixtures";
import { useHasStartedSurvey } from "./useHasStartedSurvey";

const Probe = () => <>{String(useHasStartedSurvey("mypolitics"))}</>;

describe("useHasStartedSurvey()", () => {
  afterEach(() => sessionStorage.clear());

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

  describe("when prerendered", () => {
    it("is false whatever the storage of this machine holds, so the HTML is the default", () => {
      storeSurveyRecord("mypolitics", { answers: 2 });

      expect(renderToString(<Probe />)).toBe("false");
    });
  });
});
