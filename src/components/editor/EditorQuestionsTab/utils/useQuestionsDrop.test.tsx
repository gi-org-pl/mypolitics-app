import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  createSampleQuiz,
  SAMPLE_ORIENTATION_IDS,
  SAMPLE_QUESTION_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useQuestionsDrop } from "./useQuestionsDrop";

const setup = () => {
  const onChange = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <EditorDraftScene draft={createSampleQuiz()} onChange={onChange}>
      {children}
    </EditorDraftScene>
  );
  const { result } = renderHook(() => useQuestionsDrop(), { wrapper });

  return {
    drop: (action: Parameters<typeof result.current>[0]) =>
      act(() => result.current(action)),
    onChange,
    last: () => onChange.mock.lastCall?.[0] as QuizDraft | undefined,
  };
};

const [FIRST, SECOND, THIRD] = SAMPLE_QUESTION_IDS;
const ORIENTATION = SAMPLE_ORIENTATION_IDS[19];

describe("useQuestionsDrop()", () => {
  describe("given a pill dropped on an answer", () => {
    it("makes the answer support the orientation", () => {
      const { drop, last } = setup();
      const draft = createSampleQuiz();
      const answerId = draft.questions[1].answers[0].id;

      drop({
        type: "place",
        orientationId: ORIENTATION,
        targetId: `answer:${SECOND}:${answerId}`,
      });

      expect(
        last()?.questions[1].answers[0].effects.map((e) => e.orientationId),
      ).toEqual([ORIENTATION]);
    });
  });

  describe("given a pill dropped on something that is not an answer", () => {
    it("changes nothing", () => {
      const { drop, onChange } = setup();

      drop({
        type: "place",
        orientationId: ORIENTATION,
        targetId: "axis:x:start",
      });

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("given a question dropped on another", () => {
    it("takes its place in the whole quiz", () => {
      const { drop, last } = setup();

      drop({
        type: "reorder",
        listId: "questions",
        activeId: FIRST,
        overId: THIRD,
      });

      expect(
        last()
          ?.questions.map(({ id }) => id)
          .slice(0, 3),
      ).toEqual([SECOND, THIRD, FIRST]);
    });

    it("keeps the order when the one it is dropped on is gone", () => {
      const { drop, last } = setup();

      drop({
        type: "reorder",
        listId: "questions",
        activeId: FIRST,
        overId: "gone",
      });

      expect(last()?.questions.map(({ id }) => id)).toEqual(
        SAMPLE_QUESTION_IDS,
      );
    });
  });

  describe("given an answer dropped on another of its question", () => {
    it("takes that one's place", () => {
      const { drop, last } = setup();
      const [a, b, c] = createSampleQuiz().questions[0].answers.map(
        ({ id }) => id,
      );

      drop({
        type: "reorder",
        listId: `answers:${FIRST}`,
        activeId: a,
        overId: c,
      });

      expect(
        last()
          ?.questions[0].answers.map(({ id }) => id)
          .slice(0, 3),
      ).toEqual([b, c, a]);
    });

    it("keeps the order when the one it is dropped on is not in the question", () => {
      const { drop, last } = setup();
      const answers = createSampleQuiz().questions[0].answers.map(
        ({ id }) => id,
      );

      drop({
        type: "reorder",
        listId: `answers:${FIRST}`,
        activeId: answers[0],
        overId: "gone",
      });

      expect(last()?.questions[0].answers.map(({ id }) => id)).toEqual(answers);
    });

    it("keeps the order when the question is gone", () => {
      const { drop, last } = setup();

      drop({
        type: "reorder",
        listId: "answers:gone",
        activeId: "a",
        overId: "b",
      });

      expect(last()?.questions.map(({ id }) => id)).toEqual(
        SAMPLE_QUESTION_IDS,
      );
    });
  });

  describe("given a list Pytania has nothing to do with", () => {
    it("changes nothing", () => {
      const { drop, onChange } = setup();

      drop({ type: "reorder", listId: "axes", activeId: "a", overId: "b" });

      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
