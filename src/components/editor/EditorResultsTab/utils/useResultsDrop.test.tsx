import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { QuizDraft } from "@/types/quiz-draft";
import {
  createSampleQuiz,
  SAMPLE_MODULE_IDS,
} from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { useResultsDrop } from "./useResultsDrop";

const setup = () => {
  const onChange = vi.fn<(draft: QuizDraft) => void>();
  const { result } = renderHook(() => useResultsDrop(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <EditorDraftScene draft={createSampleQuiz()} onChange={onChange}>
        {children}
      </EditorDraftScene>
    ),
  });

  return { drop: result.current, onChange };
};

describe("useResultsDrop()", () => {
  describe("given a module dropped on another of its column", () => {
    it("moves the module to the place of the other", () => {
      const { drop, onChange } = setup();

      act(() =>
        drop({
          type: "reorder",
          listId: "modules:start",
          activeId: SAMPLE_MODULE_IDS[1],
          overId: SAMPLE_MODULE_IDS[4],
        }),
      );

      const ids = onChange.mock.calls[0][0].resultModules.map(({ id }) => id);

      expect(ids.indexOf(SAMPLE_MODULE_IDS[1])).toBe(4);
      expect(ids).toHaveLength(SAMPLE_MODULE_IDS.length);
    });
  });

  describe("given a reorder of some other list", () => {
    it("changes nothing", () => {
      const { drop, onChange } = setup();

      act(() =>
        drop({
          type: "reorder",
          listId: "questions",
          activeId: SAMPLE_MODULE_IDS[1],
          overId: SAMPLE_MODULE_IDS[4],
        }),
      );

      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("given an orientation placed", () => {
    it("changes nothing", () => {
      const { drop, onChange } = setup();

      act(() =>
        drop({
          type: "place",
          orientationId: "any",
          targetId: "modules:start",
        }),
      );

      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
