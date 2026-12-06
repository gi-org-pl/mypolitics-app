import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  createSampleQuiz,
  SAMPLE_CATEGORY_IDS,
  SAMPLE_ORIENTATION_IDS,
  SAMPLE_QUESTION_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useQuestionActions } from "./useQuestionActions";

const [Q0, Q1, Q2, Q3, Q4, Q5] = SAMPLE_QUESTION_IDS;

const setup = (draft: QuizDraft = createSampleQuiz()) => {
  const onChange = vi.fn();
  const { result } = renderHook(() => useQuestionActions(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <EditorDraftScene draft={draft} onChange={onChange}>
          {children}
        </EditorDraftScene>
      </I18nProvider>
    ),
  });

  return {
    actions: result,
    onChange,
    last: () => onChange.mock.lastCall?.[0] as QuizDraft,
  };
};

const ids = (draft: QuizDraft) => draft.questions.map(({ id }) => id);

describe("useQuestionActions()", () => {
  describe("when the text of a question is changed", () => {
    it("writes it in the language the editor edits", () => {
      const { actions, last } = setup();

      act(() => actions.current.setText(Q0, "Nowa treść"));

      expect(last().questions[0].copies).toContainEqual({
        key: "text",
        lang: "pl",
        value: "Nowa treść",
      });
    });
  });

  describe("when the explanation of a question is changed", () => {
    it("writes it next to the text", () => {
      const { actions, last } = setup();

      act(() => actions.current.setExplanation(Q0, "Bo tak"));

      expect(last().questions[0].copies).toContainEqual({
        key: "explanation",
        lang: "pl",
        value: "Bo tak",
      });
    });
  });

  describe("when the category of a question is changed", () => {
    it("moves it to the category, or to none", () => {
      const { actions, last } = setup();

      act(() => actions.current.setCategory(Q0, SAMPLE_CATEGORY_IDS[2]));
      expect(last().questions[0].categoryId).toBe(SAMPLE_CATEGORY_IDS[2]);

      act(() => actions.current.setCategory(Q0, null));
      expect(last().questions[0].categoryId).toBeNull();
    });
  });

  describe("when a question is duplicated", () => {
    it("adds a copy of it", () => {
      const { actions, last } = setup();

      act(() => actions.current.duplicate(Q0));

      expect(last().questions).toHaveLength(7);
      expect(last().questions[1].answers).toHaveLength(4);
    });
  });

  describe("when a question is removed", () => {
    it("takes it out of the draft", () => {
      const { actions, last } = setup();

      act(() => actions.current.remove(Q1));

      expect(ids(last())).toEqual([Q0, Q2, Q3, Q4, Q5]);
    });
  });

  describe("when a filtered list is reordered", () => {
    it("moves a question up to the place, in the whole quiz, of the one it passed", () => {
      const { actions, last } = setup();

      act(() => actions.current.reorder([Q0, Q2, Q4], [Q4, Q0, Q2]));

      expect(ids(last())).toEqual([Q4, Q0, Q1, Q2, Q3, Q5]);
    });

    it("moves a question down to the place of the one it passed", () => {
      const { actions, last } = setup();

      act(() => actions.current.reorder([Q0, Q2, Q4], [Q2, Q4, Q0]));

      expect(ids(last())).toEqual([Q1, Q2, Q3, Q4, Q0, Q5]);
    });

    it("changes nothing when the order is the same", () => {
      const { actions, onChange } = setup();

      act(() => actions.current.reorder([Q0, Q2], [Q0, Q2]));

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("when an answer is changed", () => {
    const answerId = createSampleQuiz().questions[0].answers[1].id;

    it("changes its text", () => {
      const { actions, last } = setup();

      act(() => actions.current.setAnswerText(Q0, answerId, "Raczej tak"));

      expect(last().questions[0].answers[1].copies).toContainEqual({
        key: "text",
        lang: "pl",
        value: "Raczej tak",
      });
    });

    it("changes its step, or makes it a custom answer", () => {
      const { actions, last } = setup();

      act(() => actions.current.setAnswerStep(Q0, answerId, "disagree"));
      expect(last().questions[0].answers[1].config).toContainEqual({
        key: "step",
        value: "disagree",
      });

      act(() => actions.current.setAnswerStep(Q0, answerId, null));
      expect(
        last().questions[0].answers[1].config.some(({ key }) => key === "step"),
      ).toBe(false);
    });

    it("changes its weight, and the weight of its effects", () => {
      const { actions, last } = setup();

      act(() => actions.current.setAnswerWeight(Q0, answerId, 3));

      const answer = last().questions[0].answers[1];

      expect(answer.config).toContainEqual({ key: "weight", value: 3 });
      expect(answer.effects.every(({ weight }) => weight === 3)).toBe(true);
    });
  });

  describe("when the answers of a question are reordered", () => {
    const [a, b, c, d] = createSampleQuiz().questions[0].answers.map(
      ({ id }) => id,
    );
    const answerIds = (draft: QuizDraft) =>
      draft.questions[0].answers.map(({ id }) => id);

    it("moves an answer to its new place", () => {
      const { actions, last } = setup();

      act(() => actions.current.reorderAnswers(Q0, [b, c, a, d]));
      expect(answerIds(last())).toEqual([b, c, a, d]);

      act(() => actions.current.reorderAnswers(Q0, [d, b, c, a]));
      expect(answerIds(last())).toEqual([d, b, c, a]);
    });

    it("keeps the order when it is the same", () => {
      const { actions, last } = setup();

      act(() => actions.current.reorderAnswers(Q0, [a, b, c, d]));

      expect(answerIds(last())).toEqual([a, b, c, d]);
    });

    it("keeps the draft when the question is gone", () => {
      const { actions, last } = setup();

      act(() => actions.current.reorderAnswers("gone", [b, a]));

      expect(ids(last())).toEqual(SAMPLE_QUESTION_IDS);
    });
  });

  describe("when an answer is added", () => {
    it("appends a custom answer with what was typed", () => {
      const { actions, last } = setup();

      act(() => actions.current.addAnswer(Q0, "To zależy"));

      const answers = last().questions[0].answers;

      expect(answers).toHaveLength(5);
      expect(answers[4]).toMatchObject({
        effects: [],
        config: [],
        copies: [{ key: "text", lang: "pl", value: "To zależy" }],
      });
    });
  });

  describe("when the scale is added to a question without answers", () => {
    it("adds the four steps with the texts of their labels", () => {
      const draft = createSampleQuiz();

      draft.questions[1].answers = [];

      const { actions, last } = setup(draft);

      act(() => actions.current.addScale(Q1));

      const answers = last().questions[1].answers;

      expect(
        answers.map(({ config, copies }) => [
          config.find(({ key }) => key === "step")?.value,
          copies[0].value,
        ]),
      ).toEqual([
        ["agree_strongly", "Zdecydowanie się zgadzam"],
        ["agree", "Zgadzam się"],
        ["disagree", "Nie zgadzam się"],
        ["disagree_strongly", "Zdecydowanie się nie zgadzam"],
      ]);
    });
  });

  describe("when the matching of an answer is set", () => {
    it("gives it exactly these orientations", () => {
      const { actions, last } = setup();
      const answerId = createSampleQuiz().questions[1].answers[0].id;

      act(() =>
        actions.current.setMatching(Q1, answerId, [
          SAMPLE_ORIENTATION_IDS[14],
          SAMPLE_ORIENTATION_IDS[15],
        ]),
      );

      expect(
        last().questions[1].answers[0].effects.map((e) => e.orientationId),
      ).toEqual([SAMPLE_ORIENTATION_IDS[14], SAMPLE_ORIENTATION_IDS[15]]);
    });
  });
});
