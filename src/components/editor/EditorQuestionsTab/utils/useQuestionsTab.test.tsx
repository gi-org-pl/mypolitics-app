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

import { useQuestionsTab } from "./useQuestionsTab";

const isPhone = vi.hoisted(() => ({ current: false }));

vi.mock("@/utils/dom/useMediaQuery", () => ({
  useMediaQuery: () => isPhone.current,
}));

const setup = (
  draft: QuizDraft = createSampleQuiz(),
  onChange?: (draft: QuizDraft) => void,
) =>
  renderHook(() => useQuestionsTab(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <EditorDraftScene draft={draft} onChange={onChange}>
          {children}
        </EditorDraftScene>
      </I18nProvider>
    ),
  }).result;

describe("useQuestionsTab()", () => {
  describe("given a draft on a computer", () => {
    it("shares the questions, the chips, the issues of the cards and the orientations", () => {
      const tab = setup().current;

      expect(tab.questions).toHaveLength(6);
      expect(tab.shown).toEqual(tab.questions);
      expect(tab.chips.map(({ count }) => count)).toEqual([2, 2, 2]);
      expect(tab.categories.map(({ name }) => name)).toEqual([
        "Transport",
        "Finanse",
        "Samorząd",
      ]);
      expect(tab.issues.get(SAMPLE_QUESTION_IDS[5])).toEqual([
        "Wpisz treść pytania",
      ]);
      expect(tab.issues.get(SAMPLE_QUESTION_IDS[1])).toEqual([
        "Żadna odpowiedź nie wpływa na wynik",
      ]);
      expect(tab.groups.length).toBeGreaterThan(0);
      expect(tab.orientations.get(SAMPLE_ORIENTATION_IDS[0])?.name).toBe(
        "Komitet Zielone Miasto",
      );
      expect(tab.isPhone).toBe(false);
      expect(tab.isReadOnly).toBe(false);
    });
  });

  describe("given a draft waiting for review on a phone", () => {
    it("takes no edits", () => {
      isPhone.current = true;
      const tab = setup({ ...createSampleQuiz(), status: "in_review" }).current;

      expect(tab.isPhone).toBe(true);
      expect(tab.isReadOnly).toBe(true);
      isPhone.current = false;
    });
  });

  describe("when the search and the chip narrow the list", () => {
    it("shows the questions that match both", () => {
      const tab = setup();

      act(() => tab.current.view.setCategoryId(SAMPLE_CATEGORY_IDS[1]));
      expect(tab.current.shown.map(({ number }) => number)).toEqual([3, 4]);

      act(() => tab.current.view.setSearch("podatek"));
      expect(tab.current.shown.map(({ number }) => number)).toEqual([4]);
    });
  });

  describe("when a question is begun in the outline", () => {
    it("clears the search, keeps the chip of the category it is in and adds it", () => {
      const onChange = vi.fn();
      const tab = setup(createSampleQuiz(), onChange);

      act(() => tab.current.view.setSearch("podatek"));
      act(() => tab.current.view.setCategoryId(SAMPLE_CATEGORY_IDS[1]));
      act(() =>
        tab.current.createQuestion({
          text: "Nowe",
          categoryId: SAMPLE_CATEGORY_IDS[1],
        }),
      );

      expect(tab.current.view.filter).toEqual({
        search: "",
        categoryId: SAMPLE_CATEGORY_IDS[1],
      });
      expect(onChange.mock.lastCall?.[0].questions).toHaveLength(7);
    });

    it("falls back to all the questions when it is in another category", () => {
      const tab = setup();

      act(() => tab.current.view.setCategoryId(SAMPLE_CATEGORY_IDS[1]));
      act(() =>
        tab.current.createQuestion({
          text: "Nowe",
          categoryId: SAMPLE_CATEGORY_IDS[0],
        }),
      );

      expect(tab.current.view.filter.categoryId).toBeNull();
      expect(tab.current.questions).toHaveLength(7);
    });
  });

  describe("when a finished drag is handed to the tab", () => {
    it("changes the draft", () => {
      const onChange = vi.fn();
      const tab = setup(createSampleQuiz(), onChange);

      act(() =>
        tab.current.onDrop({
          type: "reorder",
          listId: "questions",
          activeId: SAMPLE_QUESTION_IDS[0],
          overId: SAMPLE_QUESTION_IDS[1],
        }),
      );

      expect(onChange.mock.lastCall?.[0].questions[1].id).toBe(
        SAMPLE_QUESTION_IDS[0],
      );
    });
  });
});
