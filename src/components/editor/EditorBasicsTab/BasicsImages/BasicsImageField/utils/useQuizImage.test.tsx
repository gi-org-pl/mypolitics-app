import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";
import { useQuizImage } from "./useQuizImage";

const SIZE = { width: 512, height: 512 };

const setup = (store: QuizDraftStore) => {
  const onChange = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <EditorDraftScene
      draft={createTestDraft()}
      store={store}
      onChange={onChange}
    >
      {children}
    </EditorDraftScene>
  );

  return {
    onChange,
    result: renderHook(() => useQuizImage("image.logo"), { wrapper }).result,
  };
};

describe("useQuizImage()", () => {
  describe("when a file is chosen", () => {
    it("stores it, then makes it the image with its type and size", async () => {
      const store = createMemoryDraftStore();
      const { onChange, result } = setup(store);

      act(() =>
        result.current.choose(
          new File(["png"], "logo.png", { type: "image/png" }),
          SIZE,
        ),
      );

      await waitFor(() => expect(onChange).toHaveBeenCalled());
      const draft = onChange.mock.lastCall?.[0];

      expect(draft.assets).toEqual([
        expect.objectContaining({ mime: "image/png", ...SIZE }),
      ]);
      expect(draft.config).toEqual([
        { key: "image.logo", value: draft.assets[0].id },
      ]);

      act(() => result.current.remove());

      expect(onChange.mock.lastCall?.[0].assets).toEqual([]);
    });
  });

  describe("when the store refuses the file", () => {
    it("leaves the image as it was", async () => {
      const store: QuizDraftStore = {
        ...createMemoryDraftStore(),
        putAsset: vi.fn(async () => {
          throw new Error("quota");
        }),
      };
      const { onChange, result } = setup(store);

      act(() => result.current.choose(new File(["png"], "logo.png"), SIZE));
      await waitFor(() => expect(store.putAsset).toHaveBeenCalled());

      expect(onChange).not.toHaveBeenCalled();
      expect(result.current.previewUrl).toBeUndefined();
    });
  });
});
