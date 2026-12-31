import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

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

// The content of a file, and the way back: what the draft's title is and
// whether there is a content to swap to.
const ReplacementProbe = () => {
  const { draft, replacement, replaceContent, swapContent, reload } =
    useEditorDraft();

  return (
    <>
      <p>{`${draft.copies.length} ${replacement ? "replaced" : "own"}`}</p>
      <button
        type="button"
        onClick={() =>
          replaceContent(
            { ...createTestDraft(), id: OTHER_DRAFT_ID, copies: [] },
            "quiz.json",
          )
        }
      >
        replace
      </button>
      <button type="button" onClick={swapContent}>
        swap
      </button>
      <button type="button" onClick={() => void reload()}>
        reload
      </button>
    </>
  );
};

const OTHER_DRAFT_ID = "00000000-0000-4000-8000-000000000002";

const storedCopies = async (
  store: ReturnType<typeof createMemoryDraftStore>,
  id: string,
) => {
  const loaded = await store.load(id);

  return loaded.ok ? loaded.draft.copies.length : undefined;
};

// A store with two drafts, and the provider showing the first one.
const renderFirstOfTwo = async () => {
  const store = createMemoryDraftStore();
  const first = createTestDraft();
  const second = { ...createTestDraft(), id: OTHER_DRAFT_ID };

  await store.create(first);
  await store.create(second);

  const view = render(
    <EditorDraftProvider store={store} draft={first}>
      <Probe />
    </EditorDraftProvider>,
  );
  const showSecond = () =>
    view.rerender(
      <EditorDraftProvider store={store} draft={second}>
        <Probe />
      </EditorDraftProvider>,
    );

  return { store, showSecond };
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

  describe("when a file replaces the content", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    const press = async (name: string) => {
      act(() => screen.getByRole("button", { name }).click());
      await act(() => vi.advanceTimersByTimeAsync(1000));
    };

    const setup = async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      render(
        <EditorDraftProvider store={store} draft={createTestDraft()}>
          <ReplacementProbe />
        </EditorDraftProvider>,
      );

      return store;
    };

    it("saves it to the same draft, and the content before it once swapped back", async () => {
      const store = await setup();

      await press("replace");

      expect(screen.getByRole("paragraph").textContent).toBe("0 replaced");
      expect(await storedCopies(store, DRAFT_ID)).toBe(0);
      expect((await store.list()).map(({ id }) => id)).toEqual([DRAFT_ID]);

      await press("swap");

      expect(await storedCopies(store, DRAFT_ID)).toBe(1);
    });

    it("offers no way back once the draft is read again", async () => {
      await setup();
      await press("replace");
      await press("reload");

      expect(screen.getByRole("paragraph").textContent).toBe("0 own");
    });
  });

  describe("given another draft", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("edits and saves that one, not the first", async () => {
      const { store, showSecond } = await renderFirstOfTwo();

      showSecond();
      act(() => screen.getByRole("button").click());
      await act(() => vi.advanceTimersByTimeAsync(1000));

      expect(screen.getByRole("button").textContent).toBe("saved 0");
      expect(await storedCopies(store, OTHER_DRAFT_ID)).toBe(0);
      expect(await storedCopies(store, DRAFT_ID)).toBe(1);
    });

    it("saves the waiting edit of the first draft before switching", async () => {
      const { store, showSecond } = await renderFirstOfTwo();

      act(() => screen.getByRole("button").click());
      showSecond();
      await act(() => vi.advanceTimersByTimeAsync(0));

      expect(screen.getByRole("button").textContent).toBe("saved 1");
      expect(await storedCopies(store, DRAFT_ID)).toBe(0);
      expect(await storedCopies(store, OTHER_DRAFT_ID)).toBe(1);
    });
  });
});
