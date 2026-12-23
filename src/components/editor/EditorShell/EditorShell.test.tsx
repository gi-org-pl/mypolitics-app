import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { type ReactNode, use } from "react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { EditorDraftProvider } from "@/components/editor/EditorDraftProvider/EditorDraftProvider";
import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import type {
  QuizDraft,
  QuizDraftIssue,
  QuizDraftTab,
} from "@/types/quiz-draft";
import { EditorJumpContext } from "@/utils/editor/editorJumpContext";
import {
  createTestDraft,
  QUESTION_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { validateQuizDraft } from "@/utils/quiz-draft/validation/validateQuizDraft";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorShell } from "./EditorShell";
import {
  createEditorDraftValue,
  EditorShellScene,
} from "./EditorShell.fixtures";

const PANELS: Record<QuizDraftTab, ReactNode> = {
  basics: <p>Treść Podstaw</p>,
  questions: (
    <div data-editor-entity={QUESTION_ID}>
      <textarea aria-label="Treść pytania" />
    </div>
  ),
  results: <p>Treść Wyników</p>,
};

// A question without text: "Wpisz treść pytania" on Pytania, besides the
// quiz-wide items of a one-question draft.
const createDraftWithEmptyQuestion = (): QuizDraft => {
  const draft = createTestDraft();

  return {
    ...draft,
    questions: draft.questions.map((question) => ({ ...question, copies: [] })),
  };
};

const renderShell = (
  draft: QuizDraft,
  {
    address = `/editor/${draft.id}`,
    store = createMemoryDraftStore(),
    panels = PANELS,
  }: {
    address?: string;
    store?: QuizDraftStore;
    panels?: Record<QuizDraftTab, ReactNode>;
  } = {},
) =>
  renderWithI18n(
    <MemoryRouter initialEntries={[address]}>
      <GlossaryProvider sampleQuizHref="/">
        <EditorDraftProvider store={store} draft={draft}>
          <EditorShell panels={panels} />
        </EditorDraftProvider>
      </GlossaryProvider>
    </MemoryRouter>,
  );

describe("<EditorShell />", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given a draft with things left to do", () => {
    it("shows the title, the save status and the tabs with their counts", () => {
      const draft = createDraftWithEmptyQuestion();
      renderShell(draft);

      expect(screen.getByRole("textbox", { name: "Tytuł quizu" })).toHaveValue(
        "Jakie miasto chcesz?",
      );
      expect(screen.getByRole("status")).toHaveTextContent("Szkic · zapisano");
      const counts = validateQuizDraft(draft).filter(
        ({ tab }) => tab === "questions",
      ).length;
      expect(
        screen.getByRole("tab", {
          name: `Pytania ${counts} do uzupełnienia`,
        }),
      ).toHaveAttribute("aria-selected", "false");
      expect(screen.getByRole("tabpanel")).toHaveTextContent("Treść Podstaw");
    });

    it("disables sending and says how many things block it", () => {
      const draft = createDraftWithEmptyQuestion();
      renderShell(draft);
      const blocking = validateQuizDraft(draft).filter(
        ({ blocking }) => blocking,
      ).length;

      expect(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeDisabled();
      expect(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toHaveAccessibleDescription(`Uzupełnij ${blocking} rzeczy, aby wysłać`);
    });

    it("tells that the draft is kept only in this browser", () => {
      renderShell(createDraftWithEmptyQuestion());

      expect(
        screen.getByText(/Szkic jest zapisany tylko w tej przeglądarce/),
      ).toBeVisible();
    });
  });

  describe("when an item of 'Do uzupełnienia' is chosen", () => {
    it("opens its tab and focuses its field", async () => {
      renderShell(createDraftWithEmptyQuestion());

      fireEvent.click(screen.getByRole("button", { expanded: false }));
      const list = screen.getByRole("dialog", { name: /Do uzupełnienia/ });
      await act(async () => {
        fireEvent.click(
          within(list).getByRole("button", { name: /Wpisz treść pytania/ }),
        );
      });

      expect(screen.getByRole("tab", { name: /Pytania/ })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toHaveFocus();
    });
  });

  describe("when an item of 'Do uzupełnienia' is chosen and its tab is drawn", () => {
    it("gives the panel the pending item through the jump context, until the focus has moved", async () => {
      const seen: (QuizDraftIssue | undefined)[] = [];
      const Probe = () => {
        seen.push(use(EditorJumpContext));
        return (
          <div data-editor-entity={QUESTION_ID}>
            <textarea aria-label="Treść pytania" />
          </div>
        );
      };

      renderShell(createDraftWithEmptyQuestion(), {
        panels: { ...PANELS, questions: <Probe /> },
      });
      fireEvent.click(screen.getByRole("button", { expanded: false }));
      await act(async () => {
        fireEvent.click(
          within(
            screen.getByRole("dialog", { name: /Do uzupełnienia/ }),
          ).getByRole("button", { name: /Wpisz treść pytania/ }),
        );
      });

      expect(seen[0]).toMatchObject({
        code: "question.text",
        tab: "questions",
        entityId: QUESTION_ID,
      });
      expect(seen.at(-1)).toBeUndefined();
      expect(
        screen.getByRole("textbox", { name: "Treść pytania" }),
      ).toHaveFocus();
    });
  });

  describe("when a tab is chosen", () => {
    it("shows its content in the panel of that tab", async () => {
      renderShell(createTestDraft(), {
        address: `/editor/${createTestDraft().id}?tab=questions`,
      });

      await act(async () => {
        fireEvent.click(screen.getByRole("tab", { name: /Wyniki/ }));
      });

      expect(screen.getByRole("tabpanel")).toHaveTextContent("Treść Wyników");
      expect(screen.getByRole("tabpanel")).toHaveAttribute(
        "aria-labelledby",
        "tab-results",
      );
    });
  });

  describe("when the title is typed and the field not left", () => {
    it("shows the draft as not saved yet and guards leaving the page", () => {
      renderShell(createTestDraft());
      const title = screen.getByRole("textbox", { name: "Tytuł quizu" });

      title.focus();
      fireEvent.change(title, { target: { value: "Nowy tytuł" } });

      expect(screen.getByRole("status")).toHaveTextContent("Zapisywanie…");
      expect(
        globalThis.dispatchEvent(
          new Event("beforeunload", { cancelable: true }),
        ),
      ).toBe(false);
    });

    it("has it in the page's heading, with the focus kept and nothing announced", () => {
      renderShell(createTestDraft());
      const title = screen.getByRole("textbox", { name: "Tytuł quizu" });

      title.focus();
      fireEvent.change(title, { target: { value: "Nowy tytuł" } });

      expect(
        screen
          .getByRole("heading", { level: 1, name: "Nowy tytuł" })
          .closest("[aria-live], [role=status], [role=alert]"),
      ).toBeNull();
      expect(title).toHaveFocus();
    });
  });

  describe("when the title is renamed", () => {
    it("changes the draft, which then saves", async () => {
      renderShell(createTestDraft());
      const title = screen.getByRole("textbox", { name: "Tytuł quizu" });

      title.focus();
      fireEvent.change(title, { target: { value: "Nowy tytuł" } });
      await act(async () => {
        fireEvent.keyDown(title, { key: "Enter" });
      });

      expect(screen.getByRole("status")).toHaveTextContent("Zapisywanie…");
      expect(title).toHaveValue("Nowy tytuł");
    });
  });

  describe("given a draft that is ready", () => {
    it("has no list of things left and sends after a confirmation", async () => {
      const draft = createReadySampleQuiz();
      const store = createMemoryDraftStore();
      await store.create(draft);
      renderShell(draft, { store });

      expect(screen.getByRole("status")).toHaveTextContent(
        "Gotowe do wysłania · zapisano",
      );
      expect(screen.queryByRole("button", { expanded: false })).toBeNull();
      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      );
      const confirm = screen.getAllByRole("button", {
        name: "Wyślij do sprawdzenia",
      });
      await act(async () => {
        fireEvent.click(confirm[confirm.length - 1] as HTMLElement);
      });

      expect(
        screen.getByRole("button", { name: "Wycofaj, aby edytować" }),
      ).toBeVisible();
      expect(screen.getByText("Quiz czeka na sprawdzenie")).toBeInTheDocument();
      const stored = await store.load(draft.id);
      expect(stored.ok && stored.draft.status).toBe("in_review");
    });

    it("leads 'Wypróbuj' to trying the draft, with the open tab", () => {
      const draft = createReadySampleQuiz();
      renderShell(draft, { address: `/editor/${draft.id}?tab=results` });

      expect(screen.getByRole("link", { name: "Wypróbuj" })).toHaveAttribute(
        "href",
        `/editor/${draft.id}/try?tab=results`,
      );
    });
  });

  describe("given a draft waiting for review", () => {
    it("takes no edits, offers withdrawing instead of sending and says it waits", () => {
      renderShell({ ...createReadySampleQuiz(), status: "in_review" });

      expect(
        screen.getByRole("textbox", { name: "Tytuł quizu" }),
      ).toHaveAttribute("readonly");
      expect(
        screen.queryByRole("button", { name: "Wyślij do sprawdzenia" }),
      ).toBeNull();
      expect(
        screen.getByRole("button", { name: "Wycofaj, aby edytować" }),
      ).toBeVisible();
      expect(screen.getAllByRole("status")[0]).toHaveTextContent(
        "Czeka na sprawdzenie",
      );
      expect(screen.getByText("Quiz czeka na sprawdzenie")).toBeInTheDocument();
    });
  });

  describe("given a save that failed", () => {
    it("retries the save when asked", () => {
      const value = createEditorDraftValue(createTestDraft(), "failed");
      const saveNow = vi.spyOn(value, "saveNow");
      renderWithI18n(
        <EditorShellScene value={value}>
          <EditorShell panels={PANELS} />
        </EditorShellScene>,
      );

      fireEvent.click(screen.getByRole("button", { name: "Ponów" }));

      expect(saveNow).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a conflict with another tab", () => {
    it("asks to load the stored draft", () => {
      const value = createEditorDraftValue(createTestDraft(), "conflict");
      const reload = vi.spyOn(value, "reload");
      renderWithI18n(
        <EditorShellScene value={value}>
          <EditorShell panels={PANELS} />
        </EditorShellScene>,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Wczytaj zapisany szkic" }),
      );

      expect(reload).toHaveBeenCalledTimes(1);
    });

    it("shows the loaded title, and leaving its field keeps it", async () => {
      const draft = createTestDraft();
      const store = createMemoryDraftStore();
      await store.create(draft);
      renderShell(draft, { store });
      const field = screen.getByRole("textbox", { name: "Tytuł quizu" });

      act(() => field.focus());
      fireEvent.change(field, { target: { value: "Tytuł z tej karty" } });
      await act(async () => {
        await store.save(
          {
            ...draft,
            copies: [{ key: "title", lang: "pl", value: "Tytuł z innej" }],
          },
          0,
        );
      });
      fireEvent.click(
        screen.getByRole("button", { name: "Wczytaj zapisany szkic" }),
      );
      await waitFor(() => expect(field).toHaveFocus());
      act(() => field.blur());

      expect(field).toHaveValue("Tytuł z innej");
    });
  });

  describe("given a conflict with another device", () => {
    it("asks to load the account's version", () => {
      const value = createEditorDraftValue(
        createTestDraft(),
        "conflict",
        "account-conflict",
      );
      const reload = vi.spyOn(value, "reload");
      renderWithI18n(
        <EditorShellScene value={value}>
          <EditorShell panels={PANELS} />
        </EditorShellScene>,
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Wczytaj wersję z konta" }),
      );

      expect(reload).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a draft kept on the account", () => {
    it("says so and no longer says it is kept only in this browser", () => {
      renderWithI18n(
        <EditorShellScene
          value={createEditorDraftValue(createTestDraft(), "saved", undefined, {
            accountStatus: "saved",
          })}
        >
          <EditorShell panels={PANELS} />
        </EditorShellScene>,
      );

      expect(screen.getByRole("status")).toHaveTextContent(
        "zapisano na koncie",
      );
      expect(
        screen.queryByText(/Szkic jest zapisany tylko w tej przeglądarce/),
      ).toBeNull();
    });
  });

  describe("on a phone", () => {
    it("arranges the same controls in rows, with sending in a bar at the bottom", () => {
      renderShell(createDraftWithEmptyQuestion());

      expect(
        screen.getByRole("region", { name: "Nagłówek edytora" }),
      ).toHaveClass("grid", "md:flex");
      expect(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" })
          .parentElement,
      ).toHaveClass("fixed", "bottom-0", "md:relative");
      expect(screen.getAllByRole("link", { name: "Wypróbuj" })).toHaveLength(1);
    });
  });

  describe("given a send the API did not take", () => {
    it("tells the author in the status line", () => {
      renderWithI18n(
        <EditorShellScene
          value={createEditorDraftValue(createTestDraft(), "saved", "remote")}
        >
          <EditorShell panels={PANELS} />
        </EditorShellScene>,
      );

      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie wysłano do sprawdzenia - spróbuj za chwilę",
      );
    });
  });
});
