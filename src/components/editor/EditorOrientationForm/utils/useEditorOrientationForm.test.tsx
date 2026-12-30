import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { DraftOperation } from "@/types/editor";
import type { QuizDraft } from "@/types/quiz-draft";
import { EditorDraftContext } from "@/utils/editor/editorDraftContext";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";
import {
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { toOrientationFormLook } from "@/utils/quiz-draft/toOrientationFormLook";

import { useEditorOrientationForm } from "./useEditorOrientationForm";

const withGenderedForms = (): QuizDraft => {
  const draft = createTestDraft();

  return {
    ...draft,
    orientations: draft.orientations.map((orientation) =>
      orientation.id === ORIENTATION_A
        ? {
            ...orientation,
            copies: [
              ...orientation.copies,
              { key: "name.m", lang: "pl", value: "Pieszy" },
            ],
          }
        : orientation,
    ),
  };
};

const setup = (orientationId?: string, draft = createTestDraft()) => {
  let current = draft;
  let shown = draft;
  const apply = vi.fn((operation: DraftOperation) => {
    current = operation(current);
  });
  const onClose = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <I18nProvider i18n={i18n}>
      <EditorDraftContext
        value={{
          draft: shown,
          status: "saved",
          accountStatus: "off",
          retryAccount: () => undefined,
          reviewProblems: [],
          apply,
          saveNow: async () => true,
          reload: async () => true,
          requestReview: async () => true,
          withdraw: async () => true,
          publishNewVersion: async () => ({ ok: false, error: "remote" }),
          replaceContent: () => undefined,
          swapContent: () => undefined,
          store: createMemoryDraftStore(),
        }}
      >
        {children}
      </EditorDraftContext>
    </I18nProvider>
  );
  const { result, rerender } = renderHook(
    () => useEditorOrientationForm(orientationId, onClose),
    { wrapper },
  );

  const showDraft = (next: QuizDraft) => {
    shown = next;
    rerender();
  };

  return { result, onClose, showDraft, draftAfter: () => current };
};

describe("useEditorOrientationForm()", () => {
  describe("given no orientation", () => {
    it("opens a new one of the first kind, in the first free colour", () => {
      const { result } = setup();

      expect(result.current.isNew).toBe(true);
      expect(result.current.initialValues).toEqual({
        name: "",
        kind: "organisation",
        color: 14,
        description: "",
        fullDescription: "",
        website: "",
        ...toOrientationFormLook([]),
      });
      expect(result.current.onDelete).toBeUndefined();
      expect(result.current.takenNames).toEqual([
        "Miasto pieszych",
        "Miasto kierowców",
      ]);
      expect(result.current.usedSymbols).toEqual([]);
      // The two orientations have no look of their own: their icons are
      // the ones that fit their names.
      expect(result.current.usedIcons).toEqual([
        getNameIcon("Miasto pieszych"),
        getNameIcon("Miasto kierowców"),
      ]);
    });

    it("adds it at the end of the list and closes", () => {
      const { result, onClose, draftAfter } = setup();

      act(() =>
        result.current.onSubmit({
          ...result.current.initialValues,
          name: "Rowerzysta",
        }),
      );

      expect(draftAfter().orientations).toHaveLength(3);
      expect(draftAfter().orientations.at(-1)?.copies).toContainEqual({
        key: "name",
        lang: "pl",
        value: "Rowerzysta",
      });
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("given an orientation of the draft", () => {
    it("opens its values, where it is used and the other names", () => {
      const { result } = setup(ORIENTATION_A);

      expect(result.current.isNew).toBe(false);
      expect(result.current.initialValues.name).toBe("Miasto pieszych");
      expect(result.current.hasGenderedForms).toBe(false);
      expect(result.current.takenNames).toEqual(["Miasto kierowców"]);
      expect(result.current.uses).toMatchObject({
        questions: 1,
        answers: 1,
        axes: ["Transport"],
      });
    });

    it("counts an orientation without a name as an empty name", () => {
      const draft = createTestDraft();
      const unnamed: QuizDraft = {
        ...draft,
        orientations: draft.orientations.map((orientation) =>
          orientation.id === ORIENTATION_B
            ? { ...orientation, copies: [] }
            : orientation,
        ),
      };

      expect(setup(ORIENTATION_A, unnamed).result.current.takenNames).toEqual([
        "",
      ]);
    });

    it("sees the gendered forms of its name", () => {
      expect(
        setup(ORIENTATION_A, withGenderedForms()).result.current
          .hasGenderedForms,
      ).toBe(true);
    });

    it("saves the changes and closes", () => {
      const { result, onClose, draftAfter } = setup(ORIENTATION_B);

      act(() =>
        result.current.onSubmit({
          ...result.current.initialValues,
          kind: "pole",
        }),
      );

      expect(draftAfter().orientations[1].kind).toBe("pole");
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("deletes it from everywhere and closes", () => {
      const { result, onClose, draftAfter } = setup(ORIENTATION_A);

      act(() => result.current.onDelete?.());

      expect(draftAfter().orientations.map(({ id }) => id)).toEqual([
        ORIENTATION_B,
      ]);
      expect(draftAfter().axes[0].sides.start).toEqual([]);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes, still as an edit, when the orientation is deleted elsewhere", () => {
      const draft = createTestDraft();
      const { result, onClose, showDraft } = setup(ORIENTATION_A, draft);

      showDraft({
        ...draft,
        orientations: draft.orientations.filter(
          ({ id }) => id !== ORIENTATION_A,
        ),
      });

      expect(result.current.isNew).toBe(false);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
