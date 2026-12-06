import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  CATEGORY_ID,
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { useEditorAxes } from "./useEditorAxes";

const ORIENTATIONS = new Map([
  [ORIENTATION_A, { id: ORIENTATION_A, name: "Miasto pieszych" }],
]);

const setup = () => {
  const onChange = vi.fn();
  const { result } = renderHook(() => useEditorAxes(ORIENTATIONS), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <I18nProvider i18n={i18n}>
        <EditorDraftScene draft={createTestDraft()} onChange={onChange}>
          {children}
        </EditorDraftScene>
      </I18nProvider>
    ),
  });

  return {
    result,
    last: () => onChange.mock.lastCall?.[0] as QuizDraft,
  };
};

describe("useEditorAxes()", () => {
  describe("given the draft's axes", () => {
    it("shows them as rows with the quiz's categories", () => {
      const { result } = setup();

      expect(result.current.axes.map(({ name }) => name)).toEqual([
        "Transport",
      ]);
      expect(result.current.categories).toEqual([
        { id: CATEGORY_ID, name: "Transport" },
      ]);
      expect(result.current.getUsers(AXIS_ID)).toEqual([]);
    });
  });

  describe("when the axis leads its category's group", () => {
    it("keeps the setting with the category", () => {
      const { result, last } = setup();

      act(() =>
        result.current.changeCategory(AXIS_ID, {
          categoryId: CATEGORY_ID,
          groupLead: true,
        }),
      );

      expect(last().axes[0].config).toEqual([
        { key: "groupLead", value: true },
      ]);
    });
  });

  describe("when the axes are put in order", () => {
    it("keeps that order", () => {
      const { result, last } = setup();

      act(() => result.current.reorder([AXIS_ID]));

      expect(last().axes.map(({ id }) => id)).toEqual([AXIS_ID]);
    });
  });
});
