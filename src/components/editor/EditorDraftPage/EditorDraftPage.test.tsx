import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorDraftPage } from "./EditorDraftPage";

const renderPage = (store: QuizDraftStore, draftId = DRAFT_ID) =>
  renderWithI18n(
    <AuthSessionContext value={createSessionValue()}>
      <MemoryRouter initialEntries={[`/editor/${draftId}`]}>
        <GlossaryProvider sampleQuizHref="/">
          <EditorDraftPage draftId={draftId} store={store} />
        </GlossaryProvider>
      </MemoryRouter>
    </AuthSessionContext>,
  );

describe("<EditorDraftPage />", () => {
  describe("given a draft in the store", () => {
    it("shows the skeleton while reading, then the editor with the draft", async () => {
      const store = createMemoryDraftStore();
      await store.create(createTestDraft());

      renderPage(store);

      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie szkicu…",
      );
      expect(
        await screen.findByRole("textbox", { name: "Tytuł quizu" }),
      ).toHaveValue("Jakie miasto chcesz?");
      expect(
        screen.getByRole("tablist", { name: "Części quizu" }),
      ).toBeVisible();
    });
  });

  describe("given an id no draft has", () => {
    it("says there is no such draft", async () => {
      renderPage(createMemoryDraftStore(), "missing");

      expect(
        await screen.findByRole("heading", { name: "Nie ma takiego szkicu" }),
      ).toBeVisible();
    });
  });

  describe("given a draft this app cannot read", () => {
    it("says it cannot be opened", async () => {
      const store: QuizDraftStore = {
        ...createMemoryDraftStore(),
        load: async () => ({ ok: false, error: "unreadable" }),
      };

      renderPage(store);

      expect(
        await screen.findByRole("heading", {
          name: "Tego szkicu nie da się otworzyć",
        }),
      ).toBeVisible();
    });
  });
});
