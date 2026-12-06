import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { DEFAULT_COPY_PARTS } from "../EditorStart.constants";
import { useCopyChoice } from "./useCopyChoice";

const OTHER_ID = "00000000-0000-4000-8000-0000000000aa";

describe("useCopyChoice()", () => {
  describe("given no source yet", () => {
    it("starts with the default parts and no questions", () => {
      const { result } = renderHook(() => useCopyChoice(undefined));

      expect(result.current.choice.parts).toEqual(DEFAULT_COPY_PARTS);
      expect(result.current.choice.questionIds).toEqual([]);
    });

    it("ignores a pick", () => {
      const { result } = renderHook(() => useCopyChoice(undefined));

      act(() => result.current.pickQuestions(["x"]));

      expect(result.current.choice.questionIds).toEqual([]);
    });
  });

  describe("given a source", () => {
    it("picks all its questions", () => {
      const source = createSampleQuiz();
      const { result } = renderHook(() => useCopyChoice(source));

      expect(result.current.choice.questionIds).toEqual(
        source.questions.map(({ id }) => id),
      );
    });

    describe("when a part is toggled", () => {
      it("unticks a ticked part and ticks it again", () => {
        const { result } = renderHook(() => useCopyChoice(createSampleQuiz()));

        act(() => result.current.togglePart("axes"));

        expect(result.current.choice.parts.has("axes")).toBe(false);

        act(() => result.current.togglePart("axes"));

        expect(result.current.choice.parts.has("axes")).toBe(true);
      });

      it("ticks a part that was not ticked", () => {
        const { result } = renderHook(() => useCopyChoice(createSampleQuiz()));

        act(() => result.current.togglePart("description"));

        expect(result.current.choice.parts.has("description")).toBe(true);
      });
    });

    describe("when questions are picked", () => {
      it("keeps only those", () => {
        const source = createSampleQuiz();
        const ids = [source.questions[1].id];
        const { result } = renderHook(() => useCopyChoice(source));

        act(() => result.current.pickQuestions(ids));

        expect(result.current.choice.questionIds).toEqual(ids);
      });
    });

    describe("when the source is another draft", () => {
      it("picks all its questions again and keeps the ticked parts", () => {
        const first = createSampleQuiz();
        const second: QuizDraft = {
          ...first,
          id: OTHER_ID,
          questions: first.questions.slice(0, 2),
        };
        const { result, rerender } = renderHook(
          ({ source }) => useCopyChoice(source),
          { initialProps: { source: first } },
        );

        act(() => result.current.pickQuestions([first.questions[3].id]));
        act(() => result.current.togglePart("axes"));
        rerender({ source: second });

        expect(result.current.choice.questionIds).toEqual(
          second.questions.map(({ id }) => id),
        );
        expect(result.current.choice.parts.has("axes")).toBe(false);
      });
    });
  });
});
