import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { OWN_RESULTS_STORAGE_KEY } from "@/constants/storage";
import { OWN_RESULTS } from "@/utils/comparison/own-results/ownResults.fixtures";
import {
  moduleQuiz,
  moduleQuizResult,
} from "@/utils/result-modules/resolveResult.fixtures";

import { useResultSource } from "./useResultSource";

const [{ resultId }] = OWN_RESULTS;

const readSource = (id?: string) =>
  renderHook(() => useResultSource(moduleQuiz, { ...moduleQuizResult, id }))
    .result.current;

describe("useResultSource()", () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  describe("given a result handed in from this browser", () => {
    it("is the viewer's own", () => {
      window.localStorage.setItem(
        OWN_RESULTS_STORAGE_KEY,
        JSON.stringify(OWN_RESULTS),
      );

      expect(readSource(resultId)).toEqual({
        survey: moduleQuiz,
        result: { ...moduleQuizResult, id: resultId },
        isOwn: true,
      });
    });
  });

  describe("given any other result", () => {
    it.each([
      ["opened by its address", resultId],
      ["not saved", undefined],
    ])("is not: %s", (_, id) => {
      expect(readSource(id).isOwn).toBe(false);
    });
  });
});
