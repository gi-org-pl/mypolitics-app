import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { EditorDraftProvider } from "./EditorDraftProvider";

const Probe = () => {
  const { draft, status, apply } = useEditorDraft();

  return (
    <button
      type="button"
      onClick={() => apply((each) => ({ ...each, copies: [] }))}
    >
      {`${status} ${draft.copies.length}`}
    </button>
  );
};

const leave = () => {
  const event = new Event("beforeunload", { cancelable: true });

  globalThis.dispatchEvent(event);

  return event.defaultPrevented;
};

describe("<EditorDraftProvider />", () => {
  describe("given a draft and a store", () => {
    it("gives the editor the draft, its status and the operations", () => {
      render(
        <EditorDraftProvider
          store={createMemoryDraftStore()}
          draft={createTestDraft()}
        >
          <Probe />
        </EditorDraftProvider>,
      );

      expect(screen.getByRole("button").textContent).toBe("saved 1");
      expect(leave()).toBe(false);
    });
  });

  describe("when the draft changes", () => {
    it("shows the change and guards leaving until it is saved", () => {
      render(
        <EditorDraftProvider
          store={createMemoryDraftStore()}
          draft={createTestDraft()}
        >
          <Probe />
        </EditorDraftProvider>,
      );

      act(() => screen.getByRole("button").click());

      expect(screen.getByRole("button").textContent).toBe("unsaved 0");
      expect(leave()).toBe(true);
    });
  });
});
