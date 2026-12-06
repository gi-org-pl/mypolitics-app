import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  AXIS_ID,
  createTestDraft,
  ORIENTATION_A,
  ORIENTATION_B,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { useBasicsDrop } from "./useBasicsDrop";

const SECOND = "00000000-0000-4000-8000-0000000000f2";

const createDraft = (): QuizDraft => {
  const draft = createTestDraft();

  return {
    ...draft,
    axes: [
      { ...draft.axes[0], sides: { start: [], end: [] } },
      { ...draft.axes[0], id: SECOND, position: 1 },
    ],
  };
};

const setup = () => {
  const onChange = vi.fn();
  const createAxis = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <EditorDraftScene draft={createDraft()} onChange={onChange}>
      {children}
    </EditorDraftScene>
  );
  const { result } = renderHook(() => useBasicsDrop(createAxis), { wrapper });

  return {
    drop: (action: Parameters<typeof result.current>[0]) =>
      act(() => result.current(action)),
    createAxis,
    last: () => onChange.mock.lastCall?.[0] as QuizDraft | undefined,
  };
};

describe("useBasicsDrop()", () => {
  describe("given a pill dropped on an axis end", () => {
    it("puts it there", () => {
      const { drop, last } = setup();

      drop({
        type: "place",
        orientationId: ORIENTATION_B,
        targetId: `axis:${AXIS_ID}:end`,
      });

      expect(last()?.axes[0].sides.end).toEqual([ORIENTATION_B]);
    });
  });

  describe("given a pill dropped on an end of the outline axis", () => {
    it("starts a new axis with it there", () => {
      const { drop, createAxis, last } = setup();

      drop({
        type: "place",
        orientationId: ORIENTATION_A,
        targetId: "axis:new:start",
      });

      expect(createAxis).toHaveBeenCalledWith({
        side: "start",
        orientationId: ORIENTATION_A,
      });
      expect(last()).toBeUndefined();
    });
  });

  describe("given an axis dropped on another", () => {
    it("moves it to that place", () => {
      const { drop, last } = setup();

      drop({
        type: "reorder",
        listId: "axes",
        activeId: SECOND,
        overId: AXIS_ID,
      });

      expect(last()?.axes.map(({ id }) => id)).toEqual([SECOND, AXIS_ID]);
    });
  });

  describe("given a drop Podstawy has nothing to do with", () => {
    it("changes nothing", () => {
      const { drop, createAxis, last } = setup();

      drop({
        type: "reorder",
        listId: "questions",
        activeId: "a",
        overId: "b",
      });
      drop({
        type: "place",
        orientationId: ORIENTATION_A,
        targetId: "answer:a",
      });

      expect(last()).toBeUndefined();
      expect(createAxis).not.toHaveBeenCalled();
    });
  });
});
