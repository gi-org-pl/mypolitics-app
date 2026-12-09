import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { QuizDraft, QuizDraftIssue } from "@/types/quiz-draft";
import { EditorJumpContext } from "@/utils/editor/editorJumpContext";
import { toCategoryOptions } from "@/utils/editor/toCategoryOptions";
import {
  createSampleQuiz,
  SAMPLE_CATEGORY_IDS,
  SAMPLE_QUESTION_IDS,
} from "@/utils/quiz-draft/sampleQuiz";

import { toQuestionRows } from "./toQuestionRows";
import { useQuestionsView } from "./useQuestionsView";

const [FIRST, SECOND, THIRD] = SAMPLE_QUESTION_IDS;

const issue = (
  code: QuizDraftIssue["code"],
  entityId?: string,
  tab: QuizDraftIssue["tab"] = "questions",
): QuizDraftIssue => ({ code, tab, entityId, blocking: true });

const setup = (draft: QuizDraft = createSampleQuiz()) => {
  let pending: QuizDraftIssue | undefined;
  const wrapper = ({ children }: { children: ReactNode }) => (
    <EditorJumpContext value={pending}>{children}</EditorJumpContext>
  );
  const { result, rerender } = renderHook(
    () =>
      useQuestionsView(draft, toQuestionRows(draft), toCategoryOptions(draft)),
    { wrapper },
  );

  return {
    result,
    jump: (next?: QuizDraftIssue) => {
      pending = next;
      rerender();
    },
  };
};

describe("useQuestionsView()", () => {
  describe("given a list just opened", () => {
    it("shows every question, with no card open, on Odpowiedzi and no categories panel", () => {
      const { result } = setup();

      expect(result.current.filter).toEqual({ search: "", categoryId: null });
      expect(result.current.expandedId).toBeNull();
      expect(result.current.tab).toBe("answers");
      expect(result.current.isCategoriesOpen).toBe(false);
    });
  });

  describe("when the search, the chip and the sub-tab are changed", () => {
    it("keeps them", () => {
      const { result } = setup();

      act(() => result.current.setSearch("tramwaj"));
      act(() => result.current.setCategoryId(SAMPLE_CATEGORY_IDS[1]));
      act(() => result.current.setTab("matching"));

      expect(result.current.filter).toEqual({
        search: "tramwaj",
        categoryId: SAMPLE_CATEGORY_IDS[1],
      });
      expect(result.current.tab).toBe("matching");
    });
  });

  describe("given a chip of a category that does not exist", () => {
    it("falls back to all the questions", () => {
      const { result } = setup();

      act(() => result.current.setCategoryId("gone"));

      expect(result.current.filter.categoryId).toBeNull();
    });
  });

  describe("when a card is opened and closed", () => {
    it("keeps one card open at a time", () => {
      const { result } = setup();

      act(() => result.current.setExpanded(FIRST, true));
      expect(result.current.expandedId).toBe(FIRST);

      act(() => result.current.setExpanded(SECOND, true));
      expect(result.current.expandedId).toBe(SECOND);

      act(() => result.current.setExpanded(SECOND, false));
      expect(result.current.expandedId).toBeNull();
    });
  });

  describe("when the Kategorie panel is opened and closed", () => {
    it("follows", () => {
      const { result } = setup();

      act(() => result.current.openCategories());
      expect(result.current.isCategoriesOpen).toBe(true);

      act(() => result.current.closeCategories());
      expect(result.current.isCategoriesOpen).toBe(false);
    });
  });

  describe("when 'Do uzupełnienia' goes to a question with no matched answer", () => {
    it("opens its card on Dopasowanie", () => {
      const { result, jump } = setup();

      jump(issue("question.unmatched", SECOND));

      expect(result.current.expandedId).toBe(SECOND);
      expect(result.current.tab).toBe("matching");
    });
  });

  describe("when 'Do uzupełnienia' goes to an answer", () => {
    it("opens its question on Odpowiedzi", () => {
      const draft = createSampleQuiz();
      const { result, jump } = setup(draft);

      act(() => result.current.setTab("matching"));
      jump(issue("answer.text", draft.questions[2].answers[1].id));

      expect(result.current.expandedId).toBe(THIRD);
      expect(result.current.tab).toBe("answers");
    });
  });

  describe("when 'Do uzupełnienia' goes to the text of a question", () => {
    it("opens its card and keeps the sub-tab", () => {
      const { result, jump } = setup();

      act(() => result.current.setTab("explanation"));
      jump(issue("question.text", FIRST));

      expect(result.current.expandedId).toBe(FIRST);
      expect(result.current.tab).toBe("explanation");
    });
  });

  describe("when the question it goes to is hidden by the search or the chip", () => {
    it("clears the search and the chip", () => {
      const { result, jump } = setup();

      act(() => result.current.setSearch("tramwaj"));
      act(() => result.current.setCategoryId(SAMPLE_CATEGORY_IDS[1]));
      jump(issue("question.unmatched", SECOND));

      expect(result.current.filter).toEqual({ search: "", categoryId: null });
      expect(result.current.expandedId).toBe(SECOND);
    });

    it("clears them when only the chip hides it", () => {
      const { result, jump } = setup();

      act(() => result.current.setCategoryId(SAMPLE_CATEGORY_IDS[1]));
      jump(issue("question.text", FIRST));

      expect(result.current.filter.categoryId).toBeNull();
    });
  });

  describe("when the question it goes to is shown by the search and the chip", () => {
    it("keeps them", () => {
      const { result, jump } = setup();

      act(() => result.current.setSearch("parkingi"));
      act(() => result.current.setCategoryId(SAMPLE_CATEGORY_IDS[0]));
      jump(issue("question.unmatched", SECOND));

      expect(result.current.filter).toEqual({
        search: "parkingi",
        categoryId: SAMPLE_CATEGORY_IDS[0],
      });
    });
  });

  describe("when 'Do uzupełnienia' goes to somewhere else", () => {
    it("changes nothing for an item of another tab, of no question or of a gone one", () => {
      const { result, jump } = setup();

      jump(issue("axis.side", FIRST, "basics"));
      jump(issue("questions.few"));
      jump(issue("question.text", "gone"));
      jump(undefined);

      expect(result.current.expandedId).toBeNull();
      expect(result.current.tab).toBe("answers");
    });

    it("changes nothing when the question is not among the rows", () => {
      const draft = createSampleQuiz();
      let pending: QuizDraftIssue | undefined;
      const { result, rerender } = renderHook(
        () => useQuestionsView(draft, [], toCategoryOptions(draft)),
        {
          wrapper: ({ children }: { children: ReactNode }) => (
            <EditorJumpContext value={pending}>{children}</EditorJumpContext>
          ),
        },
      );

      pending = issue("question.unmatched", SECOND);
      rerender();

      expect(result.current.expandedId).toBeNull();
    });
  });

  describe("when the same item is still pending after the card was closed", () => {
    it("does not open it again", () => {
      const { result, jump } = setup();
      const pending = issue("question.unmatched", SECOND);

      jump(pending);
      act(() => result.current.setExpanded(SECOND, false));
      jump(pending);

      expect(result.current.expandedId).toBeNull();
    });
  });
});
