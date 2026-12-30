import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { useQuizContent } from "./useQuizContent";

type Read = typeof readSurveyFromApi;
type Result = Awaited<ReturnType<Read>>;

const draft = createTestDraft();

describe("useQuizContent()", () => {
  describe("given a quiz the API has", () => {
    it("reads it", async () => {
      const read = vi.fn<Read>(async () => ({ ok: true, draft }));
      const { result } = renderHook(() => useQuizContent("s1", read));

      expect(result.current.content).toEqual({ kind: "loading" });
      await waitFor(() =>
        expect(result.current.content).toEqual({ kind: "ready", draft }),
      );
      expect(read).toHaveBeenCalledWith("s1");
    });
  });

  describe("given a quiz the API does not have", () => {
    it("says so", async () => {
      const read: Read = async () => ({ ok: false, error: "not-found" });
      const { result } = renderHook(() => useQuizContent("s1", read));

      await waitFor(() =>
        expect(result.current.content).toEqual({ kind: "not-found" }),
      );
    });
  });

  describe("given a reading that breaks", () => {
    it("reads the quiz again on a retry", async () => {
      const read = vi
        .fn<Read>()
        .mockRejectedValueOnce(new Error("offline"))
        .mockResolvedValue({ ok: true, draft });
      const { result } = renderHook(() => useQuizContent("s1", read));

      await waitFor(() =>
        expect(result.current.content).toEqual({ kind: "failed" }),
      );
      act(() => result.current.retry());

      expect(result.current.content).toEqual({ kind: "loading" });
      await waitFor(() => expect(result.current.content.kind).toBe("ready"));
    });
  });

  describe("given another quiz asked for before the first answer", () => {
    it("drops the late answer", async () => {
      const answers: Record<string, (result: Result) => void> = {};
      const read: Read = (surveyId) =>
        new Promise((resolve) => {
          answers[surveyId] = resolve;
        });
      const { result, rerender } = renderHook(
        ({ surveyId }) => useQuizContent(surveyId, read),
        { initialProps: { surveyId: "s1" } },
      );

      rerender({ surveyId: "s2" });
      await act(async () => answers.s1({ ok: true, draft }));

      expect(result.current.content).toEqual({ kind: "loading" });

      await act(async () => answers.s2({ ok: false, error: "not-found" }));

      expect(result.current.content).toEqual({ kind: "not-found" });
    });
  });
});
