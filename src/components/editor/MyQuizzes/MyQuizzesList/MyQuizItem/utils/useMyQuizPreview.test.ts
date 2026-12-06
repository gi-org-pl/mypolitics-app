import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { MyQuiz, MyQuizPreview } from "@/types/my-quizzes";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { useMyQuizPreview } from "./useMyQuizPreview";

const PREVIEW: MyQuizPreview = {
  colors: ["#4EB96F"],
  orientations: [{ color: "#4EB96F" }],
  questionCount: 3,
};

describe("useMyQuizPreview()", () => {
  describe("given a quiz on the page", () => {
    it("has nothing until the preview comes, then the preview", async () => {
      const load = vi.fn().mockResolvedValue(PREVIEW);
      const { result } = renderHook(() =>
        useMyQuizPreview(createMyQuiz(), load),
      );

      expect(result.current).toBeUndefined();
      await waitFor(() => expect(result.current).toBe(PREVIEW));
    });
  });

  describe("when the list is read again and the quiz did not change", () => {
    it("does not read it again", async () => {
      const load = vi.fn().mockResolvedValue(PREVIEW);
      const { result, rerender } = renderHook(
        ({ quiz }: { quiz: MyQuiz }) => useMyQuizPreview(quiz, load),
        { initialProps: { quiz: createMyQuiz() } },
      );

      await waitFor(() => expect(result.current).toBe(PREVIEW));
      rerender({ quiz: createMyQuiz() });

      expect(load).toHaveBeenCalledTimes(1);
    });
  });

  describe("when the quiz changes", () => {
    it("reads it again and keeps the old preview until the new one comes", async () => {
      const next = { ...PREVIEW, questionCount: 4 };
      const load = vi
        .fn()
        .mockResolvedValueOnce(PREVIEW)
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(next);
      const { result, rerender } = renderHook(
        ({ quiz }: { quiz: MyQuiz }) => useMyQuizPreview(quiz, load),
        { initialProps: { quiz: createMyQuiz() } },
      );

      await waitFor(() => expect(result.current).toBe(PREVIEW));
      rerender({ quiz: createMyQuiz({ changedAt: "2026-12-02T00:00:00Z" }) });
      await waitFor(() => expect(load).toHaveBeenCalledTimes(2));
      expect(result.current).toBe(PREVIEW);

      rerender({ quiz: createMyQuiz({ changedAt: "2026-12-03T00:00:00Z" }) });
      await waitFor(() => expect(result.current).toBe(next));
    });
  });

  describe("when the card leaves before the preview comes", () => {
    it("drops the late answer", async () => {
      let resolve: (preview: MyQuizPreview) => void = () => undefined;
      const load = vi.fn(
        () =>
          new Promise<MyQuizPreview>((done) => {
            resolve = done;
          }),
      );
      const { result, unmount } = renderHook(() =>
        useMyQuizPreview(createMyQuiz(), load),
      );

      unmount();
      resolve(PREVIEW);
      await Promise.resolve();

      expect(result.current).toBeUndefined();
    });
  });
});
