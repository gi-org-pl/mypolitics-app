import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { usePreviewRun } from "./usePreviewRun";

const draft = createTestDraft();

describe("usePreviewRun()", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given a draft", () => {
    it("starts a run with the quiz, a fresh session (the draft has one category, so it opens on the questions) and no result", () => {
      const { result } = renderHook(() => usePreviewRun(draft));

      expect(result.current.key).toBe(0);
      expect(result.current.survey.name).toBe("Jakie miasto chcesz?");
      expect(result.current.store.getState().phase).toBe("questions");
      expect(result.current.result).toBeUndefined();
    });

    it("keeps the quiz between renders of the same draft", () => {
      const { result, rerender } = renderHook(() => usePreviewRun(draft));
      const { survey } = result.current;

      rerender();

      expect(result.current.survey).toBe(survey);
    });
  });

  describe("when the run is restarted", () => {
    it("gives a new key and a new store, and nothing is carried over", () => {
      const { result } = renderHook(() => usePreviewRun(draft));
      const first = result.current;

      act(() => first.store.setState({ phase: "demographics" }));
      act(() => first.finish());
      act(() => result.current.restart());

      expect(result.current.key).toBe(1);
      expect(result.current.store).not.toBe(first.store);
      expect(result.current.store.getState().phase).toBe("questions");
      expect(result.current.result).toBeUndefined();
    });

    it("writes nothing to the storage of the tab", () => {
      const { result } = renderHook(() => usePreviewRun(draft));

      act(() => result.current.restart());

      expect(sessionStorage.length).toBe(0);
    });
  });

  describe("when the run is finished", () => {
    it("calculates the result from what the session holds at that moment", () => {
      const { result } = renderHook(() => usePreviewRun(draft));
      const { store } = result.current;

      act(() => result.current.finish());

      expect(result.current.result?.result.id).toBe(store.getState().id);
      expect(result.current.result?.result.surveyId).toBe(draft.id);
      expect(result.current.result?.result.isCalculated).toBe(true);
      expect(result.current.result?.result.answers).toEqual([]);
    });

    it("keeps the first result when it is finished a second time", () => {
      const { result } = renderHook(() => usePreviewRun(draft));

      act(() => result.current.finish());

      const first = result.current.result;

      act(() => result.current.store.setState({ id: "changed" }));
      act(() => result.current.finish());

      expect(result.current.result).toBe(first);
    });
  });
});
